package com.group4.service;

import java.util.List;
import java.util.Optional;

import com.group4.entity.Restaurant;

public interface RestaurantService {

	List<Restaurant> getAllRestaurants();

	Optional<Restaurant> getRestaurantById(Long id);

	Restaurant createRestaurant(Restaurant restaurant);

	Optional<Restaurant> updateRestaurant(Long id, Restaurant restaurant);

	boolean deleteRestaurant(Long id);

}
