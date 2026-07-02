package com.studentachievement.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.studentachievement.backend.entity.Participation;
import com.studentachievement.backend.repository.ParticipationRepository;

@RestController
@RequestMapping("/participations")
@CrossOrigin(origins = "http://localhost:5174")
public class ParticipationController {

    @Autowired
    private ParticipationRepository repository;

    @PostMapping
    public Participation addParticipation(
            @RequestBody Participation participation) {

        return repository.save(participation);
    }

    @GetMapping
    public List<Participation> getParticipations() {

        return repository.findAll();
    }
}