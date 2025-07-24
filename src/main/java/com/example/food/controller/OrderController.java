package com.example.food.controller;
import com.example.food.model.OrderItem;
import com.example.food.repository.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class OrderController {

    @Autowired
    private OrderItemRepository repo;

    @PostMapping("/order")
    public String placeOrder(@RequestBody List<OrderItem> items) {
        repo.saveAll(items);
        return "Order placed successfully!";
    }

    @GetMapping("/orders")
    public List<OrderItem> getOrders() {
        return repo.findAll();
    }
}
