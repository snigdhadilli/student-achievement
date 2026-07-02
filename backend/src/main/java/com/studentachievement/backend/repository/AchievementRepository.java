package com.studentachievement.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.studentachievement.backend.entity.Achievement;

public interface AchievementRepository
        extends JpaRepository<Achievement, Long> {

}