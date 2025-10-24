package com.example.authserver.service;

import com.example.authserver.model.dto.UserDTO;
import com.example.authserver.model.entity.User;

public interface UserService {
    User register(UserDTO userDTO);
    User findByUsername(String username);
}