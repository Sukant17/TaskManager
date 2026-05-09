package com.sukant.TaskManager.service;

import com.sukant.TaskManager.model.Task;
import com.sukant.TaskManager.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    @Autowired
    private TaskRepository taskRepository;
    public List<Task> getAllTask(){
        return taskRepository.findAll();
    }
    public void saveTask(Task task){
        taskRepository.save(task);
    }
}
