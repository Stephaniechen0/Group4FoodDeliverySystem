package com.group4.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Objects;

import org.springframework.stereotype.Repository;

import com.group4.entity.User;

/**
 * Stores users in memory. Changes are lost when the server restarts.
 */
@Repository
public class UserRepository {

	private final List<User> users = new ArrayList<>();
	private long nextId = 1;

	public UserRepository() {
		// Seed data from food-delivery-app/db.json
		save(new User(null, "Stephanie", "sc@example.com", "password"));
		save(new User(null, "Joshua", "jb@example.com", "password"));
	}

	public synchronized List<User> findAll() {
		return List.copyOf(users);
	}

	public synchronized Optional<User> findById(String id) {
		return users.stream()
				.filter(user -> user.getId().equals(id))
				.findFirst();
	}

	public synchronized Optional<User> findByEmailAndPassword(String email, String password) {
		return users.stream()
				.filter(user -> Objects.equals(user.getEmail(), email)
						&& Objects.equals(user.getPassword(), password))
				.findFirst();
	}

	/**
	 * Adds the user if its id is null, otherwise replaces the stored user with
	 * the same id.
	 */
	public synchronized User save(User user) {
		if (user.getId() == null) {
			user.setId(String.valueOf(nextId++));
			users.add(user);
		} else {
			users.replaceAll(existing -> existing.getId().equals(user.getId()) ? user : existing);
		}
		return user;
	}

	public synchronized boolean deleteById(String id) {
		return users.removeIf(user -> user.getId().equals(id));
	}

}
