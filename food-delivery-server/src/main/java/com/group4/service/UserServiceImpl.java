package com.group4.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.group4.entity.User;
import com.group4.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

	private final UserRepository repository;

	public UserServiceImpl(UserRepository repository) {
		this.repository = repository;
	}

	@Override
	public List<User> getAllUsers() {
		return repository.findAll();
	}

	@Override
	public Optional<User> getUserById(String id) {
		return repository.findById(id);
	}

	@Override
	public Optional<User> authenticate(String email, String password) {
		return repository.findByEmailAndPassword(email, password);
	}

	@Override
	public User createUser(User user) {
		// The repository assigns ids, so ignore any id sent by the client
		user.setId(null);
		return repository.save(user);
	}

	@Override
	public Optional<User> updateUser(String id, User user) {
		return repository.findById(id).map(existing -> {
			user.setId(id);
			// Responses omit the password, so keep the current one if none is sent
			if (user.getPassword() == null) {
				user.setPassword(existing.getPassword());
			}
			return repository.save(user);
		});
	}

	@Override
	public boolean deleteUser(String id) {
		return repository.deleteById(id);
	}

}
