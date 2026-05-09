package com.sukant.TaskManager.controller;


import com.sukant.TaskManager.model.Task;
import com.sukant.TaskManager.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class TaskController {

    @Autowired
    private TaskService taskService;

    @GetMapping("/tasks")
    public String getTask(Model model){
        model.addAttribute("tasks",taskService.getAllTask());
        model.addAttribute("task",new Task());
        return "tasks";
    }
    @PostMapping
    public String addTask(@ModelAttribute Task task){
        taskService.saveTask(task);
        return "redirect:/tasks";
    }
}
