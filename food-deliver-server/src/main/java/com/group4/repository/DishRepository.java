package com.group4.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.group4.entity.Dish;

@Repository
public class DishRepository {
	private static final List<Dish> dishes = new ArrayList<>();

	public List<Dish> loadDishes() {
		return new ArrayList<>(dishes);
	}

	public Optional<Dish> getDishById(String id) {
		return dishes.stream()
				.filter(dish -> Objects.equals(dish.getId(), id))
				.findFirst()
				.map(dish -> new Dish(dish.getId(), dish.getRestaurantId(), dish.getName(), dish.getCategory(),
						dish.getPrice(), dish.getIsVeg()));
	}

	public Optional<Dish> updateDish(String id, Dish updatedDish) {
		for (int index = 0; index < dishes.size(); index++) {
			if (Objects.equals(dishes.get(index).getId(), id)) {
				updatedDish.setId(id);
				dishes.set(index, updatedDish);
				return Optional.of(updatedDish);
			}
		}
		return Optional.empty();
	}

	public boolean deleteDish(String id) {
		return dishes.removeIf(dish -> Objects.equals(dish.getId(), id));
	}

	public Dish saveDish(Dish dish) {
		dishes.add(dish);
		return dish;
	}
}