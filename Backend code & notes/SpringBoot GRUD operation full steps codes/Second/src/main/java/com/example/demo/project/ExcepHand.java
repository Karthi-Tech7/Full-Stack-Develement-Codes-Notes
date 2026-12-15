package com.example.demo.project;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import jakarta.servlet.http.HttpServletRequest;

@RestControllerAdvice
public class ExcepHand {
	@ExceptionHandler(Exception.class)
	public ResponseEntity excepRes(Exception e,HttpServletRequest req) {
		
		String timestamp = LocalDateTime.now().toString();
		
		int status = HttpStatus.INTERNAL_SERVER_ERROR.value();
		
		String error = HttpStatus.INTERNAL_SERVER_ERROR.toString();
		
		String path = req.getRequestURI();
		
		String reason = e.getClass()+" "+e.getMessage();
		
		ExcepResp excepResp = new ExcepResp(timestamp, status, error, path, reason);
		
		ResponseEntity responseEntity = new ResponseEntity(excepResp,HttpStatus.INTERNAL_SERVER_ERROR);
		
		return responseEntity;
	}
}
