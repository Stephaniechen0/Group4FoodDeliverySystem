package com.group4.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.group4.entity.Dish;

public interface IDishService {
	List<Dish> getAllDishes();

	Optional<Dish> getDishById(String id);

	Dish createDish(Dish dish);

	Optional<Dish> replaceDish(String id, Dish dish);

	Optional<Dish> patchDish(String id, Map<String, Object> updates);

	boolean deleteDish(String id);
}