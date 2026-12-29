package com.group4.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.group4.entity.Restaurant;

/**
 * Stores restaurants in memory. Changes are lost when the server restarts.
 */
@Repository
public class RestaurantRepository {

	private final List<Restaurant> restaurants = new ArrayList<>();
	private long nextId = 1;

	public RestaurantRepository() {
		// Seed data from food-delivery-app/db.json
		save(new Restaurant(null, "Italian Corner", "Italian", 4.5));
		save(new Restaurant(null, "Spice Garden", "Indian", 4));
		save(new Restaurant(null, "Burger House", "American", 3.5));
	}

	public synchronized List<Restaurant> findAll() {
		return List.copyOf(restaurants);
	}

	public synchronized Optional<Restaurant> findById(Long id) {
		return restaurants.stream()
				.filter(restaurant -> restaurant.getId().equals(id))
				.findFirst();
	}

	/**
	 * Adds the restaurant if its id is null, otherwise replaces the stored
	 * restaurant with the same id.
	 */
	public synchronized Restaurant save(Restaurant restaurant) {
		if (restaurant.getId() == null) {
			restaurant.setId(nextId++);
			restaurants.add(restaurant);
		} else {
			restaurants.replaceAll(existing -> existing.getId().equals(restaurant.getId()) ? restaurant : existing);
		}
		return restaurant;
	}

	public synchronized boolean deleteById(Long id) {
		return restaurants.removeIf(restaurant -> restaurant.getId().equals(id));
	}

}
