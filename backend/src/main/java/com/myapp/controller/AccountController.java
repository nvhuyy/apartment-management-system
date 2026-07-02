package com.myapp.controller;

import com.myapp.entity.Account;
import com.myapp.service.AccountService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;

    @GetMapping
    public ResponseEntity<Page<Account>> getAccountPage(
            @RequestParam Integer pageIndex,
            @RequestParam Integer pageSize
    ) {
        return ResponseEntity.ok(accountService.getAccountPage(pageIndex, pageSize));
    }
}