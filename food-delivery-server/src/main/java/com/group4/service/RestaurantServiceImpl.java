package com.group4.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.group4.entity.Restaurant;
import com.group4.repository.RestaurantRepository;

@Service
public class RestaurantServiceImpl implements RestaurantService {

	private final RestaurantRepository repository;

	public RestaurantServiceImpl(RestaurantRepository repository) {
		this.repository = repository;
	}

	@Override
	public List<Restaurant> getAllRestaurants() {
		return repository.findAll();
	}

	@Override
	public Optional<Restaurant> getRestaurantById(Long id) {
		return repository.findById(id);
	}

	@Override
	public Restaurant createRestaurant(Restaurant restaurant) {
		// The repository assigns ids, so ignore any id sent by the client
		restaurant.setId(null);
		return repository.save(restaurant);
	}

	@Override
	public Optional<Restaurant> updateRestaurant(Long id, Restaurant restaurant) {
		return repository.findById(id).map(existing -> {
			restaurant.setId(id);
			return repository.save(restaurant);
		});
	}

	@Override
	public boolean deleteRestaurant(Long id) {
		return repository.deleteById(id);
	}

}
