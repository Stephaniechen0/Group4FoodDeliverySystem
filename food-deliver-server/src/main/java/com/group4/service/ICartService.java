package com.group4.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.group4.entity.CartItem;

public interface ICartService {
	public List<CartItem> getAllCartItems();
	
	public Optional<CartItem> getCartItemById(int id);
	
	public CartItem createCartItem(CartItem item);

	public Optional<CartItem> replaceCartItem(int id, CartItem item);

	public Optional<CartItem> patchCartItem(int id, Map<String, Object> updates);

	public boolean deleteCartItem(int id);
}
