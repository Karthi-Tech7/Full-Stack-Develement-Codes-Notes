package com.example.demo.project;

public class RespoClass<T> {
	private String status;
	private int statuscode;
	private String message;
	private T data;
	
	
	public RespoClass(String status, int statuscode, String message, T data) {
		super();
		this.status = status;
		this.statuscode = statuscode;
		this.message = message;
		this.data = data;
		
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public int getStatuscode() {
		return statuscode;
	}
	public void setStatuscode(int statuscode) {
		this.statuscode = statuscode;
	}
	public String getMessage() {
		return message;
	}
	public void setMessage(String message) {
		this.message = message;
	}
	public T getData() {
		return data;
	}
	public void setData(T data) {
		this.data = data;
	}
	
	
}
