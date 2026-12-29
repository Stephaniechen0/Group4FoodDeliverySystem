package com.group4.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.group4.entity.CartItem;
import com.group4.repository.CartRepository;

@Service
public class CartService implements ICartService {
	
	final CartRepository cartRepository;
	
	public CartService(CartRepository cartRepository) {
		super();
		this.cartRepository = cartRepository;
	}

	@Override
	public List<CartItem> getAllCartItems() {
		return this.cartRepository.loadCartItems();
	}

	@Override
	public Optional<CartItem> getCartItemById(int id) {
		return this.cartRepository.getCartItemById(id);
	}

	@Override
	public CartItem createCartItem(CartItem item) {
		return this.cartRepository.saveCartItem(item);
	}

	@Override
	public Optional<CartItem> replaceCartItem(int id, CartItem item) {
		return this.cartRepository.updateCartItem(id, item);
	}

	@Override
	public Optional<CartItem> patchCartItem(int id, Map<String, Object> updates) {
		Optional<CartItem> existingItem = this.cartRepository.getCartItemById(id);
		if (existingItem.isEmpty()) {
			return Optional.empty();
		}

		CartItem item = existingItem.get();
		Object value;
		if ((value = updates.get("dishId")) instanceof Number) {
			item.setDishId(((Number) value).intValue());
		}
		if ((value = updates.get("restaurantId")) instanceof Number) {
			item.setRestaurantId(((Number) value).intValue());
		}
		if ((value = updates.get("restaurantName")) instanceof String) {
			item.setRestaurantName((String) value);
		}
		if ((value = updates.get("dishName")) instanceof String) {
			item.setDishName((String) value);
		}
		if ((value = updates.get("price")) instanceof Number) {
			item.setPrice(((Number) value).doubleValue());
		}
		if ((value = updates.get("quantity")) instanceof Number) {
			item.setQuantity(((Number) value).intValue());
		}
		return this.cartRepository.updateCartItem(id, item);
	}

	@Override
	public boolean deleteCartItem(int id) {
		return this.cartRepository.deleteCartItem(id);
	}
	
}
