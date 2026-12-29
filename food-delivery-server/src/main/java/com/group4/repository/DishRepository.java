package com.group4.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.group4.entity.Dish;

@Repository
public class DishRepository {
	private final List<Dish> dishes = new ArrayList<>();

	public DishRepository() {
		dishes.add(new Dish("1", 1, "Margherita Pizza", "Main", 12, true));
		dishes.add(new Dish("2", 1, "Pepperoni Pizza", "Main", 15, false));
		dishes.add(new Dish("3", 1, "Pasta Alfredo", "Main", 14, true));
		dishes.add(new Dish("4", 1, "Ice Cream", "Dessert", 6, false));
		dishes.add(new Dish("5", 2, "Paneer Tikka", "Starter", 10, true));
		dishes.add(new Dish("6", 2, "Chicken Biryani", "Main", 16, false));
		dishes.add(new Dish("7", 2, "Dal Makhani", "Main", 11, true));
		dishes.add(new Dish("8", 3, "Classic Cheeseburger", "Main", 13, false));
		dishes.add(new Dish("9", 3, "Veggie Burger", "Main", 11, true));
		dishes.add(new Dish("10", 3, "French Fries", "Side", 5, true));
		dishes.add(new Dish("11", 3, "Milkshake", "Drink", 3.5, true));
	}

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