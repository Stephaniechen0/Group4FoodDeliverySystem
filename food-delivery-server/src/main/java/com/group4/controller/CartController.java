package com.group4.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.group4.entity.CartItem;
import com.group4.service.ICartService;

@RequestMapping("/api/cart")
@RestController
public class CartController {
	private final ICartService cartService;
	
	public CartController(ICartService cartService) {
		this.cartService = cartService;
	}
	
	@GetMapping
	public List<CartItem> printCart() {
		return this.cartService.getAllCartItems();
	}
	
	@GetMapping("/{id}")
	public CartItem printCartById(@PathVariable int id) {
		return this.cartService.getCartItemById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cart item not found"));
	}
	
	@PostMapping
	public CartItem addCartItem(@RequestBody CartItem item) {
		return this.cartService.createCartItem(item);
	}

	@PutMapping("/{id}")
	public CartItem replaceCartItem(@PathVariable int id, @RequestBody CartItem item) {
		return this.cartService.replaceCartItem(id, item)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cart item not found"));
	}

	@PatchMapping("/{id}")
	public CartItem patchCartItem(@PathVariable int id, @RequestBody Map<String, Object> updates) {
		return this.cartService.patchCartItem(id, updates)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cart item not found"));
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void deleteCartItem(@PathVariable int id) {
		if (!this.cartService.deleteCartItem(id)) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Cart item not found");
		}
	}
}
