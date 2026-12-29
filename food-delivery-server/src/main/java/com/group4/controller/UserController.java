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
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.group4.entity.User;
import com.group4.service.UserService;

@RestController
@RequestMapping("/api/user")
public class UserController {

	private final UserService service;

	public UserController(UserService service) {
		this.service = service;
	}

	public record LoginRequest(String email, String password) {
	}

	@PostMapping("/login")
	public User login(@RequestBody LoginRequest credentials) {
		return service.authenticate(credentials.email(), credentials.password())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
	}

	@GetMapping
	public List<User> getAll() {
		return service.getAllUsers();
	}

	@GetMapping("/{id}")
	public ResponseEntity<User> getById(@PathVariable String id) {
		return ResponseEntity.of(service.getUserById(id));
	}

	@PostMapping
	public ResponseEntity<User> create(@RequestBody User user) {
		User created = service.createUser(user);
		return ResponseEntity.created(URI.create("/api/user/" + created.getId())).body(created);
	}

	@PutMapping("/{id}")
	public ResponseEntity<User> update(@PathVariable String id, @RequestBody User user) {
		return ResponseEntity.of(service.updateUser(id, user));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable String id) {
		return service.deleteUser(id)
				? ResponseEntity.noContent().build()
				: ResponseEntity.notFound().build();
	}

}
