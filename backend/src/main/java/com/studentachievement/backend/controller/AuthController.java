package com.studentachievement.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.studentachievement.backend.entity.Student;
import com.studentachievement.backend.repository.StudentRepository;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private StudentRepository repository;

    @PostMapping("/login")
    public Student login(@RequestBody Student request) {

        System.out.println("========== LOGIN REQUEST ==========");
        System.out.println("Email: " + request.getEmail());
        System.out.println("Password: " + request.getPassword());

        Student student = repository.findByEmail(request.getEmail());

        if (student == null) {
            System.out.println("LOGIN FAILED - USER NOT FOUND");
            return null;
        }

        if (student.getPassword() == null) {
            System.out.println("LOGIN FAILED - PASSWORD NULL IN DB");
            return null;
        }

        if (!student.getPassword().equals(request.getPassword())) {
            System.out.println("LOGIN FAILED - WRONG PASSWORD");
            return null;
        }

        System.out.println("LOGIN SUCCESS");
        System.out.println("Name: " + student.getName());
        System.out.println("Role: " + student.getRole());
        System.out.println("===================================");

        return student;
    }
}