package org.fzl.orderservice;

import org.fzl.orderservice.entities.Order;
import org.fzl.orderservice.entities.ProductItem;
import org.fzl.orderservice.enums.OrderState;
import org.fzl.orderservice.model.Product;
import org.fzl.orderservice.repository.OrderRepository;
import org.fzl.orderservice.repository.ProductItemRepository;
import org.fzl.orderservice.restClients.InventoryRestClient;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;
import java.util.List;
import java.util.Random;
import java.util.UUID;

@SpringBootApplication
@EnableFeignClients
public class OrderServiceApplication {

    public static void main(String[] args) {

        SpringApplication.run(OrderServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner commandLineRunner(
            OrderRepository orderRepository,
            ProductItemRepository productItemRepository,
            InventoryRestClient inventoryRestClient) {
        return args -> {
            List<Product> allProducts = inventoryRestClient.getAllProduct();
            for (int i = 0; i < 5; i++) {
                Order order = Order.builder()
                        .id(UUID.randomUUID().toString())
                        .date(LocalDate.now())
                        .state(OrderState.PENDING)
                        .build();
                Order savedOrder = orderRepository.save(order);
                allProducts.forEach(p -> {
                    ProductItem productItem = ProductItem.builder()
                            .productId(p.getId())
                            .quantity(new Random().nextInt(20))
                            .price(p.getPrice())
                            .order(savedOrder)
                            .build();
                    productItemRepository.save(productItem);
                });
            };
        };
    }
}
