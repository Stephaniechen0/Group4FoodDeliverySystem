package com.group4.service;

import java.util.List;
import java.util.Optional;

import com.group4.entity.User;

public interface UserService {

	List<User> getAllUsers();

	Optional<User> getUserById(String id);

	Optional<User> authenticate(String email, String password);

	User createUser(User user);

	Optional<User> updateUser(String id, User user);

	boolean deleteUser(String id);

}
