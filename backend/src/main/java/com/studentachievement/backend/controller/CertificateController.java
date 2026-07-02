package com.studentachievement.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.studentachievement.backend.entity.Certificate;
import com.studentachievement.backend.repository.CertificateRepository;

@RestController
@RequestMapping("/certificates")
@CrossOrigin(origins = "http://localhost:5174")
public class CertificateController {

    @Autowired
    private CertificateRepository repository;

    @PostMapping
    public Certificate addCertificate(
            @RequestBody Certificate certificate) {
        return repository.save(certificate);
    }

    @GetMapping
    public List<Certificate> getCertificates() {
        return repository.findAll();
    }
}