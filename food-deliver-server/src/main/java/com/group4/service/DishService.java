package com.group4.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.group4.entity.Dish;
import com.group4.repository.DishRepository;

@Service
public class DishService implements IDishService {
	private final DishRepository dishRepository;

	public DishService(DishRepository dishRepository) {
		this.dishRepository = dishRepository;
	}

	@Override
	public List<Dish> getAllDishes() {
		return dishRepository.loadDishes();
	}

	@Override
	public Optional<Dish> getDishById(String id) {
		return dishRepository.getDishById(id);
	}

	@Override
	public Dish createDish(Dish dish) {
		return dishRepository.saveDish(dish);
	}

	@Override
	public Optional<Dish> replaceDish(String id, Dish dish) {
		return dishRepository.updateDish(id, dish);
	}

	@Override
	public Optional<Dish> patchDish(String id, Map<String, Object> updates) {
		Optional<Dish> existingDish = dishRepository.getDishById(id);
		if (existingDish.isEmpty()) {
			return Optional.empty();
		}

		Dish dish = existingDish.get();
		Object value;
		if ((value = updates.get("restaurantId")) instanceof Number) {
			dish.setRestaurantId(((Number) value).intValue());
		}
		if ((value = updates.get("name")) instanceof String) {
			dish.setName((String) value);
		}
		if ((value = updates.get("category")) instanceof String) {
			dish.setCategory((String) value);
		}
		if ((value = updates.get("price")) instanceof Number) {
			dish.setPrice(((Number) value).doubleValue());
		}
		if ((value = updates.get("isVeg")) instanceof Boolean) {
			dish.setIsVeg((Boolean) value);
		}
		return dishRepository.updateDish(id, dish);
	}

	@Override
	public boolean deleteDish(String id) {
		return dishRepository.deleteDish(id);
	}
}