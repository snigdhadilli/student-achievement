package com.studentachievement.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.studentachievement.backend.entity.Event;
import com.studentachievement.backend.repository.EventRepository;

@RestController
@RequestMapping("/events")
@CrossOrigin(origins = "http://localhost:5174")
public class EventController {

    @Autowired
    private EventRepository repository;

    @PostMapping
    public Event addEvent(@RequestBody Event event) {
        return repository.save(event);
    }

    @GetMapping
    public List<Event> getEvents() {
        return repository.findAll();
    }
}