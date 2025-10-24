package com.example.authserver.service;


import com.example.authserver.model.dto.UserDTO;
import com.example.authserver.model.entity.Role;
import com.example.authserver.model.entity.User;
import com.example.authserver.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Lazy
    private final PasswordEncoder passwordEncoder;

    @Override
    public User register(UserDTO userDTO) {
        if (userRepository.existsByUsername(userDTO.getUsername()) || userRepository.existsByEmail(userDTO.getEmail())) {
            throw new RuntimeException("Username or Email already exists");
        }

        if (!userDTO.getPassword().equals(userDTO.getConfirmationPassword())) {
            throw new RuntimeException("Passwords do not match");
        }

        User user = new User(
                null,
                userDTO.getUsername(),
                userDTO.getEmail(),
                passwordEncoder.encode(userDTO.getPassword()),
                userDTO.getTelephone(),
                Role.ROLE_USER // ✅ Force default role
        );

        return userRepository.save(user);
    }

    @Override
    public User findByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }
}