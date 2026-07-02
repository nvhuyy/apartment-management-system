package com.myapp.service;

import com.myapp.dto.PieSliceDto;
import com.myapp.dto.ResBody;
import com.myapp.dto.billing.*;
import com.myapp.entity.*;
import com.myapp.exception.ResourceNotFoundException;
import com.myapp.repository.*;

import jakarta.annotation.Nonnull;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class BillingService {
    // TODO: tách thành các service nhỏ hơn
    private final BillingPeriodRepository billingPeriodRepository;
    private final InvoiceRepository invoiceRepository;
    private final InvoiceItemRepository invoiceItemRepository;
    private final FeeTypeRepository feeTypeRepository;
    private final MeterRepository meterRepository;
    private final TransactionRepository transactionRepository;
    private final FileService fileService;
    private final ApartmentRepository apartmentRepository;
    private final AccountRepository accountRepository;

    private static final Pattern INV_PATTERN = Pattern.compile("^INV([0-9]+)$"); // ko giới hạn slg chữ số
    private static final DateTimeFormatter SEPAY_DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    public Page<InvoiceDto> fetchInvoicePage(Integer pageIndex, Integer pageSize) {
        Pageable pageable = PageRequest.of(pageIndex, pageSize, Sort.by("period.createdAt").descending());
        Page<Invoice> rawPage = invoiceRepository.getRawInvoicePage(pageable);
        return rawPage.map(i -> new InvoiceDto(
                i.getId(),
                i.getApartment().getNumber(),
                i.getPeriod().getTitle(),
                i.getStatus(),
                i.getQrLink(),
                i.getTotalFee(),
                i.getNote()
        ));
    }

    public Page<InvoiceDto> fetchInvoicePageOfApt(String username, Integer pageIndex, Integer pageSize) {
        Account acc = accountRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Tài khoản", "tên", username));

        Pageable pageable = PageRequest.of(pageIndex, pageSize, Sort.by("period.createdAt").descending());
        Page<Invoice> rawPage = invoiceRepository.getRawInvoicePageOfApt(acc, pageable);

        return rawPage.map(i -> new InvoiceDto(
                i.getId(),
                i.getApartment().getNumber(),
                i.getPeriod().getTitle(),
                i.getStatus(),
                i.getQrLink(),
                i.getTotalFee(),
                i.getNote()
        ));
    }

    public List<BillingPeriodDto> getPeriods() {

        return billingPeriodRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .map(p -> new BillingPeriodDto(
                        p.getId(),
                        p.getTitle(),
                        p.getInvoices().size(),
                        p.getDeadline(),
                        p.getNotifyCount(),
                        p.getCreatedAt(),
                        p.getExcelFileKeys().stream()
                                .map(key -> new FeeExcelDto(
                                        extractDisplayName(key),
                                        key
                                )).toList()
                ))
                .toList();
    }


    @Transactional
    public ResBody<Void> createPeriod(
            String title, LocalDateTime deadline, List<MultipartFile> files
    ) {
        BillingPeriod newPeriod = billingPeriodRepository.save(BillingPeriod.builder()
                .title(title)
                .deadline(deadline)
                .notifyCount(0)
                .build());

        List<String> fileKeys = new ArrayList<>();
        for (MultipartFile file : files) {
            String fileName = file.getOriginalFilename();
            if (fileName != null && fileName.contains(".")) {
                String type = fileName.substring(0, fileName.lastIndexOf('.'));
                String fileKey = fileService.upload(file, "billing-periods", newPeriod.getId(), type);
                fileKeys.add(fileKey);
            }
        }
        newPeriod.setExcelFileKeys(fileKeys);

        return new ResBody<>("Tạo đợt thu phí mới thành công", null);
    }


    public ResBody<Void> deletePeriod(Long pid) {
        BillingPeriod period = billingPeriodRepository.findById(pid)
                .orElseThrow(() -> new ResourceNotFoundException("Đợt thu", "ID", pid));
        for (String fileKey : period.getExcelFileKeys()) {
            fileService.deleteParentFolder(fileKey, 2);
        }
        billingPeriodRepository.deleteById(pid);
        return new ResBody<>("Xóa đợt thu phí có ID là " + pid + " thành công", null);
    }

    @Transactional
    public ResBody<Void> editPeriod(Long pid, String title, LocalDateTime deadline) {
        BillingPeriod period = billingPeriodRepository.findById(pid)
                .orElseThrow(() -> new ResourceNotFoundException("Đợt thu", "ID", pid));
        System.out.println(">> SERVICE: editPeriod " + pid + title + deadline);
        period.setTitle(title);
        period.setDeadline(deadline);
        return new ResBody<>("Cập nhật đợt thu phí có ID=" + pid + " thành công", null);
    }


    @Transactional
    public ResBody<Void> generateInvoices(Long periodId) {

        BillingPeriod period = billingPeriodRepository.findById(periodId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Đợt thu phí",
                                "id",
                                periodId
                        ));

        Map<String, Map<String, Integer>> quantityData =
                loadQuantityData(period);

        List<Apartment> apartments =
                apartmentRepository.findAll();

        List<FeeType> feeTypes =
                feeTypeRepository.findAll();

        List<Invoice> invoices = new ArrayList<>();
        List<InvoiceItem> invoiceItems = new ArrayList<>();

        for (Apartment apartment : apartments) {

            if (apartment.getStatus() == ApartmentStatus.MAINTENANCE ||
                    apartment.getStatus() == ApartmentStatus.VACANT)
                continue;

            Invoice invoice = Invoice.builder()
                    .apartment(apartment)
                    .period(period)
                    .status(InvoiceStatus.UNPAID)
                    .totalFee(0L)
                    .build();
            invoiceRepository.save(invoice);
            invoice.setQrLink("https://qr.sepay.vn/img?bank=BIDV&acc=96247NFD9X&template=&amount="
                    + invoice.getTotalFee()
                    + "&des=INV"
                    + invoice.getId());
            invoices.add(invoice);

            long totalFee = 0;

            for (FeeType feeType : feeTypes) {

                InvoiceItem item =
                        createInvoiceItem(
                                apartment,
                                feeType,
                                quantityData
                        );

                if (item == null) {
                    continue;
                }

                item.setInvoice(invoice);

                invoiceItems.add(item);

                totalFee += item.getMoneyAmount();
            }

            invoice.setTotalFee(totalFee);
        }

        invoiceRepository.saveAll(invoices); //.saveAllAndFlush(invoices);
        invoiceItemRepository.saveAll(invoiceItems);

        return new ResBody<>("Đã tạo " + invoices.size() + " hóa đơn thành công", null);
    }


    public List<FeeTypeDto> fetchFeeTypes() {
        return feeTypeRepository.findAll()
                .stream()
                .map(type -> new FeeTypeDto(
                        type.getId(),
                        type.getCalcMethod(),
                        type.getCode(),
                        type.getDisplayName(),
                        type.getUnitName(),
                        type.getUpdatedAt())
                ).toList();
    }


    public ByteArrayInputStream exportMeterReadingTemplate(MeterType type) throws IOException {

        List<Meter> meters = meterRepository.findByType(type);

        try (Workbook workbook = new XSSFWorkbook()) {

            Sheet sheet = workbook.createSheet(type + "Meter Readings");

            // 1. Tạo Font cho Header (In đậm, màu trắng)
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setColor(IndexedColors.WHITE.getIndex());

            // 2. Tạo CellStyle cho Header và set màu nền (Background Color)
            CellStyle headerStyle = workbook.createCellStyle();
            headerStyle.setFont(headerFont);
            headerStyle.setFillForegroundColor(IndexedColors.CORNFLOWER_BLUE.getIndex()); // Bạn có thể đổi màu tùy thích ở đây
            headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // Tạo căn giữa cho đẹp mắt (Tùy chọn)
            headerStyle.setAlignment(HorizontalAlignment.CENTER);

            Row header = sheet.createRow(0);

            // 3. Tạo các cell header và áp dụng style vừa tạo
            Cell cell0 = header.createCell(0);
            cell0.setCellValue("Mã căn hộ");
            cell0.setCellStyle(headerStyle);

            Cell cell1 = header.createCell(1);
            cell1.setCellValue("Chỉ số cũ (làm tròn hàng đơn vị)");
            cell1.setCellStyle(headerStyle);

            Cell cell2 = header.createCell(2);
            cell2.setCellValue("Chỉ số mới (làm tròn hàng đơn vị)");
            cell2.setCellStyle(headerStyle);

            // Data
            int rowIdx = 1;
            for (Meter meter : meters) {
                Row row = sheet.createRow(rowIdx++);
                row.createCell(0)
                        .setCellValue(meter.getApartment().getNumber());
                row.createCell(1)
                        .setCellValue(
                                meter.getLatestReading() == null
                                        ? 0
                                        : meter.getLatestReading()
                        );
                // Để trống cho nhân viên nhập
                row.createCell(2);
            }

            sheet.autoSizeColumn(0);
            sheet.autoSizeColumn(1);
            sheet.autoSizeColumn(2);

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            workbook.write(out);

            return new ByteArrayInputStream(out.toByteArray());
        }
    }


    public Page<TransactionDto> fetchTransactionPage(Integer pageIndex, Integer pageSize) {
        Pageable pageable = PageRequest.of(pageIndex, pageSize, Sort.by("paidAt").descending());
        Page<Transaction> rawPage = transactionRepository.getRawTransactionPage(pageable);
        return rawPage.map(t -> new TransactionDto(
                t.getId(),
                t.getInvoice().getId(),
                t.getMethod(),
                t.getMoneyAmount(),
                t.getNote(),
                t.getPaidAt()
        ));
    }


    @Transactional  // nhớ bật ngrok.exe
    public void createBankingTransaction(@Nonnull SepayRequest body) {
        Matcher matcher = INV_PATTERN.matcher(body.code());
        if (matcher.matches()) {
            String numberStr = matcher.group(1);
            Long invoiceId = Long.parseLong(numberStr);
            Invoice invoice = invoiceRepository.findById(invoiceId)
                    .orElseThrow(() -> new ResourceNotFoundException("Hóa đơn", "id", invoiceId));
//            if(invoice.getTotalFee().equals(body.transferAmount())) {}
            if(invoice.getStatus() == InvoiceStatus.PAID) return;

            transactionRepository.save(Transaction.builder()
                    .invoice(invoice)
                    .method(PayMethod.BANKING)
                    .moneyAmount(invoice.getTotalFee())
                    .paidAt(LocalDateTime.parse(body.transactionDate(), SEPAY_DATE_FORMATTER))
                    .build());
            invoice.setStatus(InvoiceStatus.PAID);
            invoiceRepository.save(invoice);    // nếu ko @Transactional
        } else {
            System.out.println("Mã không đúng định dạng mẫu!");
        }
    }

    public ResBody<Void> createCashTransaction(Long invoiceId) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new ResourceNotFoundException("Hóa đơn", "id", invoiceId));
        transactionRepository.save(Transaction.builder()
                .invoice(invoice)
                .method(PayMethod.CASH)
                .moneyAmount(invoice.getTotalFee())
                .paidAt(LocalDateTime.now())
                .build());
        invoice.setStatus(InvoiceStatus.PAID);
        invoiceRepository.save(invoice);
        return new ResBody<>("Thanh toán offline hóa đơn có ID=" + invoiceId + " thành công", null);
    }


    public InvoiceDetail fetchInvoiceDetail(Long invoiceId) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new ResourceNotFoundException("Hóa đơn", "ID", invoiceId));


        return new InvoiceDetail(
                invoice.getTransaction() != null
                        ? invoice.getTransaction().getPaidAt()
                        : null,
                invoice.getItems().stream().map(item -> new InvoiceItemDto(
                        item.getType().getDisplayName(),
                        item.getType().getUnitName(),
                        item.getQuantity(),
                        item.getMoneyAmount()
                )).toList()
        );
    }


    public List<PieSliceDto> getInvoiceCountGroupByStatus(String periodTitle) {
        BillingPeriod period = billingPeriodRepository.findByTitle(periodTitle)
                .orElseThrow(() -> new ResourceNotFoundException("Đợt thu", "tên", periodTitle));

        return invoiceRepository.countInvoicesGroupByStatus(period);
    }


    private InvoiceItem createInvoiceItem(
            Apartment apartment,
            FeeType feeType,
            Map<String, Map<String, Integer>> quantityData
    ) {

        Integer quantity =
                getQuantity(
                        apartment.getNumber(),
                        feeType.getDisplayName(),
                        quantityData
                );

        if (quantity == null) {
            return null;
        }

        long moneyAmount;

        if (feeType.getCalcMethod() == CalculationMethod.LINEAR) {
            moneyAmount =
                    calculateLinearFee(
                            feeType,
                            quantity
                    );
        } else {
            moneyAmount =
                    calculateTieredFee(
                            feeType,
                            quantity
                    );
        }

        return InvoiceItem.builder()
                .type(feeType)
                .quantity(quantity)
                .moneyAmount(moneyAmount)
                .build();
    }

    private Integer getQuantity(
            String apartmentNumber,
            String displayName,
            Map<String, Map<String, Integer>> quantityData
    ) {

        Map<String, Integer> feeData =
                quantityData.get(displayName);

        if (feeData == null) {
            return null;
        }

        return feeData.get(apartmentNumber);
    }

    private long calculateLinearFee(
            FeeType feeType,
            int quantity
    ) {

        TariffTier tier =
                feeType.getTiers()
                        .stream()
                        .findFirst()
                        .orElseThrow(() ->
                                new RuntimeException(
                                        feeType.getDisplayName()
                                                + " chưa có bảng giá"
                                ));

        return quantity * tier.getUnitPrice();
    }

    private long calculateTieredFee(
            FeeType feeType,
            int quantity
    ) {

        List<TariffTier> tiers =
                feeType.getTiers()
                        .stream()
                        .sorted(
                                Comparator.comparing(
                                        TariffTier::getTier
                                )
                        )
                        .toList();

        long total = 0;

        for (TariffTier tier : tiers) {

            int from = tier.getFromValue();

            int to =
                    tier.getToValue() == null
                            ? Integer.MAX_VALUE
                            : tier.getToValue();

            if (quantity < from) {
                continue;
            }

            int used =
                    Math.min(quantity, to)
                            - from
                            + 1;

            total += (long) used * tier.getUnitPrice();
        }

        return total;
    }

    private Map<String, Map<String, Integer>> loadQuantityData(
            BillingPeriod period
    ) {

        Map<String, Map<String, Integer>> result =
                new HashMap<>();

        for (String fileKey : period.getExcelFileKeys()) {

            String displayName =
                    extractDisplayName(fileKey);

            Map<String, Integer> values =
                    readApartmentValues(fileKey);

            result.put(displayName, values);
        }

        return result;
    }

    private String extractDisplayName(
            String fileKey
    ) {

        Path path = Paths.get(fileKey);

        return path.getName(
                path.getNameCount() - 2
        ).toString();
    }

    private Map<String, Integer> readApartmentValues(
            String fileKey
    ) {

        Map<String, Integer> result =
                new HashMap<>();

        Resource resource =
                fileService.load(fileKey);

        try (
                InputStream is = resource.getInputStream();
                Workbook workbook = WorkbookFactory.create(is)  // TODO: workbook?
        ) {

            Sheet sheet = workbook.getSheetAt(0);

            validateHeader(sheet, fileKey);

            for (int rowIdx = 1;
                 rowIdx <= sheet.getLastRowNum();
                 rowIdx++) {

                Row row = sheet.getRow(rowIdx);

                if (row == null) {
                    continue;
                }

                String apartmentNumber =
                        getStringCell(row.getCell(0));

                Integer quantity =
                        getIntegerCell(row.getCell(1));

                if (apartmentNumber == null
                        || quantity == null) {
                    continue;
                }

                result.put(
                        apartmentNumber,
                        quantity
                );
            }

            return result;

        } catch (Exception e) {

            throw new RuntimeException(
                    "Không thể đọc file excel: "
                            + fileKey,
                    e
            );
        }
    }

    private void validateHeader(
            Sheet sheet,
            String fileKey
    ) {

        Row header = sheet.getRow(0);

        if (header == null) {
            throw new RuntimeException(
                    "File " + fileKey + " không có header"
            );
        }

        String col1 =
                getStringCell(header.getCell(0));

        String col2 =
                getStringCell(header.getCell(1));

        if (!"apartmentNumber".equalsIgnoreCase(col1)
                || !"quantity".equalsIgnoreCase(col2)) {

            throw new RuntimeException(
                    "File "
                            + fileKey
                            + " sai định dạng. Header phải là: "
                            + "[apartmentNumber, quantity]"
            );
        }
    }

    private String getStringCell(Cell cell) {

        if (cell == null) {
            return null;
        }

        return switch (cell.getCellType()) {

            case STRING -> cell.getStringCellValue().trim();

            case NUMERIC -> String.valueOf(
                    (long) cell.getNumericCellValue()
            );

            default -> null;
        };
    }

    private Integer getIntegerCell(Cell cell) {

        if (cell == null) {
            return null;
        }

        return switch (cell.getCellType()) {

            case NUMERIC -> (int) cell.getNumericCellValue();

            case STRING -> Integer.parseInt(
                    cell.getStringCellValue().trim()
            );

            default -> null;
        };
    }
}
