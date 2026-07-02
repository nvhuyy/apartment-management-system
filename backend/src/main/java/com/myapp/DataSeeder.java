package com.myapp;

import com.myapp.entity.*;
import com.myapp.repository.*;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AccountRepository accountRepository;
    private final ApartmentRepository aptRepository;
    private final ResidentRepository residentRepository;
    private final PasswordEncoder passwordEncoder;
    private final RepairRequestRepository repairRequestRepository;
    private final RepairRequestLogRepository repairRequestLogRepository;
    private final TechnicianRepository technicianRepository;
    private final BillingPeriodRepository billingPeriodRepository;
    private final InvoiceRepository invoiceRepository;
    private final InvoiceItemRepository invoiceItemRepository;
    private final FeeTypeRepository feeTypeRepository;
    private final TariffTierRepository tariffStepRepository;
    private final MeterRepository meterRepository;
    private final TransactionRepository transactionRepository;
    private final AnnouncementRepository announcementRepository;

    @Override
    public void run(String... args) {
        if (accountRepository.count() == 0) {
            List<Account> accounts = List.of(
                    Account.builder().username("manager0").password(passwordEncoder.encode("123")).role(Role.MANAGER).email("nguyenvh2k5@gmail.com").build(),
//                    Account.builder().username("receptionist0").password(passwordEncoder.encode("123")).role(Role.RECEPTIONIST).email("nguyenhuy14062k5@gmail.com").build(),
                    Account.builder().username("residentA").password(passwordEncoder.encode("123")).role(Role.RESIDENT).email("nguyenhuy14062k5@gmail.com").build(),
                    Account.builder().username("residentC").password(passwordEncoder.encode("123")).role(Role.RESIDENT).email("nguyenhuy14062k5@gmail.com").build(),
                    Account.builder().username("technicianA").password(passwordEncoder.encode("123")).role(Role.TECHNICIAN).email("nguyenhuy14062k5@gmail.com").build(),
                    Account.builder().username("technicianB").password(passwordEncoder.encode("123")).role(Role.TECHNICIAN).email("nguyenhuy14062k5@gmail.com").build(),
                    Account.builder().username("accountantA").password(passwordEncoder.encode("123")).role(Role.ACCOUNTANT).email("nguyenhuy14062k5@gmail.com").build()
            );
            accountRepository.saveAll(accounts);
            System.out.println(">> Vừa seed " + accounts.size() + " các tài khoản");
        }

        if (aptRepository.count() == 0) {
            List<Account> accounts = accountRepository.findAll();
            List<Apartment> apts = List.of(
                    Apartment.builder().number("101").acc(accounts.get(1)).floor(1).area(40).status(ApartmentStatus.SOLD).build(),
                    Apartment.builder().number("102").floor(1).area(30).status(ApartmentStatus.MAINTENANCE).build(),
                    Apartment.builder().number("201").floor(2).area(60).status(ApartmentStatus.VACANT).build(),
                    Apartment.builder().number("301").acc(accounts.get(2)).floor(3).area(50).status(ApartmentStatus.RENTED).build(),
                    Apartment.builder().number("401").floor(4).area(45).status(ApartmentStatus.VACANT).build()
            );
            aptRepository.saveAll(apts);
            System.out.println(">> Vừa seed các căn hộ");
        }

        if (residentRepository.count() == 0) {
            List<Apartment> apts = aptRepository.findAll();
            List<Account> accounts = accountRepository.findAll();
            List<Resident> residents = List.of(
                    Resident.builder().fullname("Resident A").phone("0123456789").apartment(apts.get(0)).account(accounts.get(1)).build(),
                    Resident.builder().fullname("Resident B").phone("077777777").apartment(apts.get(0)).build(),
                    Resident.builder().fullname("Resident C").phone("088888888").apartment(apts.get(3)).account(accounts.get(2)).build(),
                    Resident.builder().fullname("Resident D").phone("099999999").apartment(apts.get(3)).build(),
                    Resident.builder().fullname("Resident E").phone("033333333").build(),
                    Resident.builder().fullname("Resident F").phone("044444444").build(),
                    Resident.builder().fullname("Resident G").phone("0222222222").build(),
                    Resident.builder().fullname("Resident H").phone("0111111111").build()
            );
            residentRepository.saveAll(residents);
            System.out.println(">> Vừa seed các cư dân");
        }

        if (technicianRepository.count() == 0) {
            List<Account> accounts = accountRepository.findAll();
            List<Technician> technicians = List.of(
                    Technician.builder().fullname("Technician A").phone("0123456789").specialty(RepairType.ELECTRICAL).account(accounts.get(3)).build(),
                    Technician.builder().fullname("Technician B").phone("0123456788").specialty(RepairType.ELEVATOR).account(accounts.get(4)).build()
            );
            technicianRepository.saveAll(technicians);
            System.out.println(">> Vừa seed các kỹ thuật viên bảo trì");
        }


        if (repairRequestRepository.count() == 0) {
            List<Account> accounts = accountRepository.findAll();
//            List<Technician> technicians = technicianRepository.findAll();
            List<RepairRequest> requests = List.of(
                    RepairRequest.builder().createdBy(accounts.get(1    )).type(RepairType.ELECTRICAL).description("Bóng đèn hành lang tầng 2 bị hỏng").currentStatus(RepairRequestStatus.PENDING).floors(List.of(2)).build(),
                    RepairRequest.builder().createdBy(accounts.get(2)).type(RepairType.ELEVATOR).description("Nút bấm của thang máy bị hỏng").currentStatus(RepairRequestStatus.PENDING).build()
            );
            repairRequestRepository.saveAll(requests);

            List<RepairRequestLog> reqLogs = List.of(
                    RepairRequestLog.builder().repairRequest(requests.get(0)).oldStatus(null).newStatus(RepairRequestStatus.PENDING).build(),
                    RepairRequestLog.builder().repairRequest(requests.get(1)).oldStatus(null).newStatus(RepairRequestStatus.PENDING).build()
            );
            repairRequestLogRepository.saveAll(reqLogs);
            System.out.println(">> Vừa seed các yêu cầu sửa chữa");
        }

        if (feeTypeRepository.count() == 0) {
            List<FeeType> types = List.of(
                    FeeType.builder().code("ELECTRICITY").calcMethod(CalculationMethod.TIERED).displayName("Điện").unitName("kWh").updatedAt(LocalDateTime.now()).build(),
                    FeeType.builder().code("WATER").calcMethod(CalculationMethod.TIERED).displayName("Nước").unitName("m³").updatedAt(LocalDateTime.now()).build(),
//                    FeeType.builder().code("CAR_PARKING").displayName("Trông giữ ô tô theo tháng").unit("xe").unitPrice(900000.0).updatedAt(LocalDateTime.now()).build(),
//                    FeeType.builder().code("MOTORBIKE_PARKING").displayName("Trông giữ xe máy theo tháng").unit("xe").unitPrice(150000.0).updatedAt(LocalDateTime.now()).build(),
//                    FeeType.builder().code("BIKE_PARKING").displayName("Trông giữ xe đạp theo tháng").unit("xe").unitPrice(90000.0).updatedAt(LocalDateTime.now()).build(),
                    FeeType.builder().code("MANAGEMENT").calcMethod(CalculationMethod.LINEAR).displayName("Quản lý").unitName("m²").updatedAt(LocalDateTime.now()).build()
            );
            feeTypeRepository.saveAll(types);
            System.out.println(">> Vừa seed " + types.size() + " loại phí");

            if (tariffStepRepository.count() == 0) {
//                LocalDateTime effectiveFrom = LocalDateTime.of(2025, 5, 10, 0, 0);
                List<TariffTier> steps = List.of(
                        TariffTier.builder().feeType(types.get(0)).tier(1).fromValue(1).toValue(50).unitPrice(1984L).build(),
                        TariffTier.builder().feeType(types.get(0)).tier(2).fromValue(51).toValue(100).unitPrice(2050L).build(),
                        TariffTier.builder().feeType(types.get(0)).tier(3).fromValue(101).toValue(200).unitPrice(2380L).build(),
                        TariffTier.builder().feeType(types.get(0)).tier(4).fromValue(201).toValue(300).unitPrice(2998L).build(),
                        TariffTier.builder().feeType(types.get(0)).tier(5).fromValue(301).toValue(400).unitPrice(3350L).build(),
                        TariffTier.builder().feeType(types.get(0)).tier(6).fromValue(401).toValue(Integer.MAX_VALUE).unitPrice(3460L).build(),

                        TariffTier.builder().feeType(types.get(1)).tier(1).fromValue(1).toValue(4).unitPrice(6700L).build(),
                        TariffTier.builder().feeType(types.get(1)).tier(2).fromValue(5).toValue(6).unitPrice(12900L).build(),
                        TariffTier.builder().feeType(types.get(1)).tier(3).fromValue(7).toValue(Integer.MAX_VALUE).unitPrice(14400L).build(),

                        TariffTier.builder().feeType(types.get(2)).tier(1).fromValue(0).toValue(Integer.MAX_VALUE).unitPrice(10000L).build()
                );
                tariffStepRepository.saveAll(steps);
                System.out.println(">> Vừa seed " + steps.size() + " bậc biểu giá");
            }
        }


        if (meterRepository.count() == 0) {
            List<Apartment> apts = aptRepository.findAll();
            List<Meter> meters = new ArrayList<>();

            for (Apartment apt : apts) {
                meters.add(Meter.builder().apartment(apt).type(MeterType.ELECTRICITY).latestReading(1000L).build());
                meters.add(Meter.builder().apartment(apt).type(MeterType.WATER).latestReading(1000L).build());
            }

            meterRepository.saveAll(meters);
            System.out.println(">> Vừa seed " + meters.size() + " công tơ");
        }


        if (billingPeriodRepository.count() == 0) {
            List<BillingPeriod> periods = List.of( // title phải khác nhau
                    BillingPeriod.builder().title("Điện-nước-dịch vụ 4/2026").deadline(LocalDateTime.parse("2026-05-10T23:59:59")).notifyCount(1).build(),
                    BillingPeriod.builder().title("Điện-nước-dịch vụ 5/2026").deadline(LocalDateTime.parse("2026-06-10T23:59:59")).notifyCount(1).build()
            );
            billingPeriodRepository.saveAll(periods);
            System.out.println(">> Vừa seed " + periods.size() + " đợt thu phí");

            if (invoiceRepository.count() == 0) {
                List<Apartment> activeApartments = aptRepository.findAll().stream()
                        .filter(apt -> apt.getStatus() == ApartmentStatus.RENTED || apt.getStatus() == ApartmentStatus.SOLD)
                        .toList();

                List<Invoice> invoicesToSave = new ArrayList<>();
                for (BillingPeriod period : periods) {
                    for (Apartment apartment : activeApartments) {

//                        long fakeTotalFee = (700000 + ((long) (Math.random() * 700) * 1000));

                        Invoice invoice = Invoice.builder()
                                .apartment(apartment)
                                .period(period)
                                .status(InvoiceStatus.UNPAID)
//                                .qrLink("")
//                                .totalFee(fakeTotalFee)
                                .build();
                        invoicesToSave.add(invoice);
                    }
                }

                if (!invoicesToSave.isEmpty()) {
                    invoiceRepository.saveAll(invoicesToSave);
                    System.out.println(">> Vừa seed " + invoicesToSave.size() + " hóa đơn");

                    List<FeeType> types = feeTypeRepository.findAllWithTiers(); // findAll đóng session trc khi kích hoạt lazy loading
                    System.out.println(">> RIGHT BEFORE seed invoice item");
                    for (Invoice invoice : invoicesToSave) {
                        int electricKWh = 100 + (int) (Math.random() * 200);
                        int waterM3 = 10 + (int) (Math.random() * 20);
                        Integer area = invoice.getApartment().getArea();
                        List<InvoiceItem> items = List.of(
                                InvoiceItem.builder().invoice(invoice).type(types.get(0)).quantity(electricKWh).moneyAmount(electricKWh*4000L).build(),
                                InvoiceItem.builder().invoice(invoice).type(types.get(1)).quantity(waterM3).moneyAmount(waterM3*20000L).build(),
                                InvoiceItem.builder().invoice(invoice).type(types.get(2)).quantity(area).moneyAmount(area*types.get(2).getTiers().get(0).getUnitPrice()).build()
                        );
                        invoiceItemRepository.saveAll(items);

                        long totalMoney = items.stream()
                                .mapToLong(InvoiceItem::getMoneyAmount)
                                .sum();
                        invoice.setTotalFee(totalMoney);    // TODO: thêm qrLink
                        invoice.setQrLink("https://qr.sepay.vn/img?bank=BIDV&acc=96247NFD9X&template=&amount="
                                + totalMoney
                                + "&des=INV"
                                + invoice.getId());
                        invoiceRepository.save(invoice);
                    }
                    System.out.println(">> RIGHT BEFORE seed transactions");
                    if(transactionRepository.count() == 0) {
                        transactionRepository.save(Transaction.builder()
                                        .invoice(invoicesToSave.get(1))
                                        .method(PayMethod.CASH)
                                        .moneyAmount(invoicesToSave.get(1).getTotalFee())
                                        .paidAt(LocalDateTime.now())
//                                        .sendContent("mẫu")
//                                        .transactionCode("PAY-1")
                                        .build()
                        );
                        invoicesToSave.get(1).setStatus(InvoiceStatus.PAID);
                        invoiceRepository.save(invoicesToSave.get(1));   // vì ko có @Transactional
                    }
                }
            }
        }

        if(announcementRepository.count() == 0) {
            List<Announcement> ls = List.of(
                    Announcement.builder().title("Ngắt điện phục vụ bảo trì").content("Thời gian: 8h-9h 21/6/2026\nMong các cư dân thông cảm").build()
            );
            announcementRepository.saveAll(ls);
        }
    }
}
