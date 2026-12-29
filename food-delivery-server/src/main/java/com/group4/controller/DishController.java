package com.group4.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.group4.entity.Dish;
import com.group4.service.IDishService;

@RequestMapping("/api/dishes")
@RestController
public class DishController {
	private final IDishService dishService;

	public DishController(IDishService dishService) {
		this.dishService = dishService;
	}

	@GetMapping
	public List<Dish> getAllDishes(@RequestParam(required = false) Integer restaurantId) {
		List<Dish> dishes = dishService.getAllDishes();
		if (restaurantId == null) {
			return dishes;
		}
		return dishes.stream()
				.filter(dish -> dish.getRestaurantId() == restaurantId)
				.toList();
	}

	@GetMapping("/{id}")
	public Dish getDishById(@PathVariable String id) {
		return dishService.getDishById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Dish not found"));
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public Dish addDish(@RequestBody Dish dish) {
		return dishService.createDish(dish);
	}

	@PutMapping("/{id}")
	public Dish replaceDish(@PathVariable String id, @RequestBody Dish dish) {
		return dishService.replaceDish(id, dish)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Dish not found"));
	}

	@PatchMapping("/{id}")
	public Dish patchDish(@PathVariable String id, @RequestBody Map<String, Object> updates) {
		return dishService.patchDish(id, updates)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Dish not found"));
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void deleteDish(@PathVariable String id) {
		if (!dishService.deleteDish(id)) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Dish not found");
		}
	}
}