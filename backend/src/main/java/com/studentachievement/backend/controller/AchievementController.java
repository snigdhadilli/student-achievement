package com.studentachievement.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.studentachievement.backend.entity.Achievement;
import com.studentachievement.backend.repository.AchievementRepository;

@RestController
@RequestMapping("/achievements")
public class AchievementController {

    @Autowired
    private AchievementRepository repository;

    @PostMapping
    public Achievement addAchievement(
            @RequestBody Achievement achievement) {

        return repository.save(achievement);
    }

    @GetMapping
    public List<Achievement> getAchievements() {

        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Achievement getAchievementById(
            @PathVariable Long id) {

        return repository.findById(id).orElse(null);
    }

    @DeleteMapping("/{id}")
    public String deleteAchievement(
            @PathVariable Long id) {

        repository.deleteById(id);

        return "Achievement Deleted Successfully";
    }
}