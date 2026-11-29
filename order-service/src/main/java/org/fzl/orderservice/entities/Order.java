package org.fzl.orderservice.entities;

import jakarta.persistence.*;
import lombok.*;
import org.fzl.orderservice.enums.OrderState;

import java.time.LocalDate;
import java.util.List;
@Entity
@NoArgsConstructor @AllArgsConstructor @Builder @Getter @Setter @ToString
@Table(name = "Orders")
public class Order {
    @Id
    private String id;
    private LocalDate date;
    @Enumerated(EnumType.STRING)
    private OrderState state;
    @OneToMany(mappedBy = "order")
    private List<ProductItem> productItems;
}
