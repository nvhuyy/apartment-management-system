package com.myapp.controller;

import com.myapp.dto.PieSliceDto;
import com.myapp.dto.ResBody;
import com.myapp.dto.billing.*;
import com.myapp.entity.MeterType;
import com.myapp.entity.PayMethod;
import com.myapp.service.BillingService;

import lombok.RequiredArgsConstructor;
import org.springframework.core.io.InputStreamResource;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/billing")
public class BillingController {

    private final BillingService billingService;


    @GetMapping("/invoice-page")
    public ResponseEntity<Page<InvoiceDto>> fetchInvoicePage(
            @RequestParam Integer pageIndex,
            @RequestParam Integer pageSize
    ) {
        return ResponseEntity.ok(billingService.fetchInvoicePage(pageIndex, pageSize));
    }

    @GetMapping("/invoices")
    public ResponseEntity<Page<InvoiceDto>> fetchInvoicePageOfApt(
            @RequestParam String username,
            @RequestParam Integer pageIndex,
            @RequestParam Integer pageSize
    ) {
        return ResponseEntity.ok(billingService.fetchInvoicePageOfApt(username, pageIndex, pageSize));
    }


    @GetMapping("/billing-periods")
    public ResponseEntity<List<BillingPeriodDto>> fetchBillingPeriods() {
        return ResponseEntity.ok(billingService.getPeriods());
    }


    @PostMapping("/billing-periods")
    public ResponseEntity<ResBody<Void>> createBillingPeriods(
            @RequestParam String title,
            @RequestParam LocalDateTime deadline,
            @RequestParam List<MultipartFile> files
    ) {
        System.out.println(">> CONTROLLER: createBillingPeriods");
        return ResponseEntity.ok(billingService.createPeriod(title, deadline, files));
    }

    @PatchMapping("/billing-periods/{pid}")
    public ResponseEntity<ResBody<Void>> updateBillingPeriods(
            @PathVariable Long pid,
            @RequestBody EditPeriodRequest body
    ) {
        // record thì phải truy cập bằng accessor
        return ResponseEntity.ok(billingService.editPeriod(pid, body.title(), body.deadline()));
    }

    @DeleteMapping("/billing-periods/{pid}")
    public ResponseEntity<ResBody<Void>> deleteBillingPeriod(@PathVariable Long pid) {
        return ResponseEntity.ok(billingService.deletePeriod(pid));
    }


    @PostMapping("/billing-periods/{pid}/generate-invoices")
    public ResponseEntity<ResBody<Void>> generateInvoices(@PathVariable Long pid) {
        return ResponseEntity.ok(billingService.generateInvoices(pid));
    }


    @GetMapping("/fee-types")
    public ResponseEntity<List<FeeTypeDto>> fetchFeeTypes() {
        return ResponseEntity.ok(billingService.fetchFeeTypes());
    }


    @GetMapping("/meters/template")
    public ResponseEntity<InputStreamResource> exportTemplate(
            @RequestParam MeterType type
    ) throws IOException {

        ByteArrayInputStream excel = billingService.exportMeterReadingTemplate(type);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=meter-template.xlsx"
                )
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(new InputStreamResource(excel));
    }


    @GetMapping("/transaction-page")
    public ResponseEntity<Page<TransactionDto>> fetchTransactionPage(
            @RequestParam Integer pageIndex,
            @RequestParam Integer pageSize
    ) {
        return ResponseEntity.ok(billingService.fetchTransactionPage(pageIndex, pageSize));
    }


    @PostMapping("/transactions/banking")
    public void createBankingTransaction(
        @RequestBody SepayRequest reqBody
    ) {
        billingService.createBankingTransaction(reqBody);
    }

    @PostMapping("/transactions/cash/{invoiceId}")
    public ResponseEntity<ResBody<Void>> createCashTransaction(
            @PathVariable Long invoiceId
    ) {
        return ResponseEntity.ok(billingService.createCashTransaction(invoiceId));
    }


    @GetMapping("/invoices/{id}")
    public ResponseEntity<InvoiceDetail> fetchInvoiceDetail(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(billingService.fetchInvoiceDetail(id));
    }


    @GetMapping("/invoices/count-per-status")
    public ResponseEntity<List<PieSliceDto>> getInvoiceCountGroupByStatus(@RequestParam String periodTitle) {
        return ResponseEntity.ok(billingService.getInvoiceCountGroupByStatus(periodTitle));
    }
}
