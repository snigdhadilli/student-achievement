package com.studentachievement.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studentachievement.backend.entity.Event;

public interface EventRepository extends JpaRepository<Event, Long> {
}