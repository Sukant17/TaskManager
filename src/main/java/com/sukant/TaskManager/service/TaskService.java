package com.sukant.TaskManager.service;

import com.sukant.TaskManager.model.Task;
import com.sukant.TaskManager.repository.TaskRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    @Autowired
    private TaskRepository taskRepository;
    @Autowired
    private ModelMapper modelMapper;
    public List<Task> getAllTask(){
        return taskRepository.findAll();
    }
    public void saveTask(Task task){
        taskRepository.save(task);
    }
    public void deleteTask(Long id){
        taskRepository.deleteById(id);
    }
    public Task updateTask(Long id,Task updateTask){
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(()->new RuntimeException("Task not found"));
        modelMapper.map(updateTask,existingTask);
        return taskRepository.save(existingTask);
    }
}
