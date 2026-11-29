package org.fzl.orderservice.web;

import org.fzl.orderservice.entities.Order;
import org.fzl.orderservice.repository.OrderRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class OrdersRestController {
    private OrderRepository orderRepository;


    @GetMapping("/orders")
    public List<Order> findAllOrders(){
        return orderRepository.findAll();
    }
    @GetMapping("/orders/{id}")
    public Order findOrderById(@PathVariable String id){
        return orderRepository.findById(id).get();
    }
}
