package com.studentachievement.backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.studentachievement.backend.repository.StudentRepository;
import com.studentachievement.backend.repository.AchievementRepository;
import com.studentachievement.backend.repository.EventRepository;
import com.studentachievement.backend.repository.CertificateRepository;
import com.studentachievement.backend.repository.ParticipationRepository;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin(origins = "http://localhost:5174")
public class DashboardController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AchievementRepository achievementRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private CertificateRepository certificateRepository;

    @Autowired
    private ParticipationRepository participationRepository;

    @GetMapping
    public Map<String, Object> getDashboardStats() {

        Map<String, Object> stats = new HashMap<>();

        stats.put("students", studentRepository.count());
        stats.put("achievements", achievementRepository.count());
        stats.put("events", eventRepository.count());
        stats.put("certificates", certificateRepository.count());
        stats.put("participations", participationRepository.count());

        return stats;
    }
}