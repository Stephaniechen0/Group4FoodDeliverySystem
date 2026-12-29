package com.group4.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.group4.entity.Restaurant;
import com.group4.service.RestaurantService;

@RestController
@RequestMapping("/api/restaurant")
public class RestaurantController {

	private final RestaurantService service;

	public RestaurantController(RestaurantService service) {
		this.service = service;
	}

	@GetMapping
	public List<Restaurant> getAll() {
		return service.getAllRestaurants();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Restaurant> getById(@PathVariable Long id) {
		return ResponseEntity.of(service.getRestaurantById(id));
	}

	@PostMapping
	public ResponseEntity<Restaurant> create(@RequestBody Restaurant restaurant) {
		Restaurant created = service.createRestaurant(restaurant);
		return ResponseEntity.created(URI.create("/api/restaurant/" + created.getId())).body(created);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Restaurant> update(@PathVariable Long id, @RequestBody Restaurant restaurant) {
		return ResponseEntity.of(service.updateRestaurant(id, restaurant));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		return service.deleteRestaurant(id)
				? ResponseEntity.noContent().build()
				: ResponseEntity.notFound().build();
	}

}
