package com.group4.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.group4.entity.CartItem;

@Repository
public class CartRepository {
	private final List<CartItem> items = new ArrayList<>();
	private int nextId = 1;
	
	public List<CartItem> loadCartItems() {
		return new ArrayList<CartItem>(items);
	}
	
	public Optional<CartItem> getCartItemById(int id) {
		return items.stream()
				.filter(i -> i.getId() == id)
				.findFirst()
				.map(item -> new CartItem(
						item.getId(),
                        item.getDishId(),
                        item.getRestaurantId(),
                        item.getRestaurantName(),
                        item.getDishName(),
                        item.getPrice(),
                        item.getQuantity()
                ));
	}

	public Optional<CartItem> updateCartItem(int id, CartItem updatedItem) {
		for (int index = 0; index < items.size(); index++) {
			if (items.get(index).getId() == id) {
				updatedItem.setId(id);
				items.set(index, updatedItem);
				return Optional.of(updatedItem);
			}
		}
		return Optional.empty();
	}

	public boolean deleteCartItem(int id) {
		for (int index = 0; index < items.size(); index++) {
			if (items.get(index).getId() == id) {
				items.remove(index);
				return true;
			}
		}
		return false;
	}
	
	public CartItem saveCartItem(CartItem item) {
		item.setId(nextId++);
		items.add(item);
		return item;
	}
}
