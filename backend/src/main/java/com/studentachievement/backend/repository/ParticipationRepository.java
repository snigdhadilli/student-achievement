package com.studentachievement.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studentachievement.backend.entity.Participation;

public interface ParticipationRepository
        extends JpaRepository<Participation, Long> {
}