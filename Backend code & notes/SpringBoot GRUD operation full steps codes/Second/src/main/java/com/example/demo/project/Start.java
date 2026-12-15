package com.example.demo.project;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.net.URL;
import java.util.*;

@RestController
@RequestMapping("/start")
public class Start {

	@GetMapping("/int")
	private int readInt() {
		return 210;
	}
	
	@GetMapping("/string")
	private String readString() {
		return "welcome";
	}
	@GetMapping("/json")
	public List <Map <String,Object>> jsondis() {
		Map <String,Object> m1= new LinkedHashMap<>();
		m1.put("id", 1);
		m1.put("name", "arun");
		m1.put("location", "chennai");
		
		Map <String,Object> m2= new LinkedHashMap<>();
		m2.put("id", 1);
		m2.put("name", "arun");
		m2.put("location", "chennai");
		
		Map <String,Object> m3= new LinkedHashMap<>();
		m3.put("id", 1);
		m3.put("name", "arun");
		m3.put("location", "chennai");
		
		List <Map <String,Object>> l = new LinkedList<>();
		l.add(m1);
		l.add(m2);
		l.add(m3);
		
		return l;
	}
	@Autowired
	private ServiceAll service;

	@GetMapping("/users")
	public List<Table1> getAllUsers() {
	    return service.serReadAllUsers();
	}
	@PostMapping("/single")
	public Table1 single(@RequestBody Table1 data) {
		return service.callpost(data);
	}
	
	@PostMapping("/multi")
	public List<Table1> multi(@RequestBody List<Table1> data){
		return service.multi(data);
	}
	
	@PostMapping("/ppath")
	public Map<String,Object> getPath(@RequestBody Table1 data) {
		Table1 user = service.callpost(data);
		Map<String,Object> so=new LinkedHashMap<>();
		so.put("UserMessage", "Added"+user.getName()+"new users");
		so.put("user", user);
		
		return so;
	}
	
	@PostMapping("/path")
	public Map<String,Object> getPath(@RequestBody List<Table1> data) {
		List<Table1> user = service.multi(data);
		Map<String,Object> so=new LinkedHashMap<>();
		so.put("UserMessage","Added " + user.size() + " new users");
		so.put("user", user);
		
		return so;
	}
	
	@GetMapping("/getp")
	public Table1 getp(@RequestParam("id") Long id) {
		return service.readById(id);
	}
	
	@GetMapping("/getpath/{id}")
	public Table1 getpath(@PathVariable("id") Long id) {
		return service.readById(id);
	}
	
	@GetMapping("/readName")
	public List<Table1> readByName(@RequestParam("name") String name){
		return service.serReadName(name);
	}
	
	@GetMapping("/readPathvar/{name}")
	public List<Table1> pathVar(@PathVariable("name") String name) {
		return service.serReadName(name);
	}
	
	@GetMapping("/respo")
	public RespoClass<Table1> respoMess(@RequestParam("id") Long id){
		Table1 user = service.readById(id);
		if(user==null) {
			RespoClass<Table1> resp = new RespoClass<Table1>("not found",404,"the given user id"+id+"is not found",user);
			return resp;
		}else {
			RespoClass<Table1> resp = new RespoClass<Table1>("user found",200,"the given user"+id+"is found",user);
			return resp;
		}
	}
	
	
	@GetMapping("/rename/{name}")
	public RespoClass<List<Table1>> respoMess(@PathVariable("name") String name){
		List<Table1> user = service.serReadName(name);
		if(user.isEmpty()) {
			RespoClass<List<Table1>> resp = new RespoClass<>("not found",404,"the given user id" +name+" is not found",user);
			return resp;
		}else {
			RespoClass<List<Table1>> resp = new RespoClass<>("user found",200,"the given user"+ name +"is found",user);
			return resp;
		}
	}
	
	
	@GetMapping("/notfound/{name}")
	public ResponseEntity<RespoClass<List<Table1>>> notfound404(@PathVariable("name") String name){
		List<Table1> user = service.serReadName(name);
		if(user.isEmpty()) {
			RespoClass<List<Table1>> resp = new RespoClass<>("not found",404,"the given username " +name+" is not found",user);
			ResponseEntity<RespoClass<List<Table1>>> body = ResponseEntity.status(HttpStatus.NOT_FOUND).body(resp);
			return body;
		}else {
			RespoClass<List<Table1>> resp = new RespoClass<>("user found",200,"the given user"+ name +"is found",user);
			return ResponseEntity.status(HttpStatus.OK).body(resp);
		}
	}
	
	@GetMapping("/addheader")
	public ResponseEntity<List<Table1>> addheader(){
		List<Table1> user = service.serReadAllUsers();
		return ResponseEntity.ok().header("message", "header create successful").body(user);
	}
	
	@PostMapping("/createDatawith201")
	public ResponseEntity<Table1> create(@RequestBody Table1 data) {
		Table1 user = service.callpost(data);
		URI uri = URI.create("/createDatawith201/"+user.getName());
		return ResponseEntity.created(uri).body(user);
	}
	
	@PostMapping("/accept")
	public ResponseEntity<Table1> accept(@RequestBody Table1 data) {
		Table1 user = service.method202(data);
		return ResponseEntity.accepted().body(data);
	}
	
	@PostMapping("/post404")
	public ResponseEntity<List<Table1>> post404(@RequestBody List<Table1> data) {
		List<Table1> user = service.multi(data);
		URI uri = URI.create("/post404/"+user.get(0).getName());
		return ResponseEntity.created(uri).body(user);
	}
	
	@GetMapping("/get403")
	public ResponseEntity<Object> getmethod403(@RequestParam("id") Long id)
	{
		Table1 user = service.getmethod403(id);
		if(id==10 || id ==5)
		{
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("This access for denied for given id"+id);
		}
		else {
			return ResponseEntity.ok().body(user);
		}
	}
	
	@GetMapping("getmethod422")
	public ResponseEntity<Object> getmethod422(@RequestParam("id") Long id)
	{
		Table1 user = service.getmethod403(id);
		if(id<=0)
		{
			return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body("The user id" +id+" is unprocessable number ");
		}
		else if(user==null)
		{
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("The given  user id "+id+" is not  exists");
		}
		else {
			return ResponseEntity.ok().body(user);
		}
	}
	
	@GetMapping("/getmethod500")
	public int method500()
	{
		return 10/0;
	}
	
	@GetMapping("/getmethod501")
	public ResponseEntity<String> method501()
	{
		return ResponseEntity.status(HttpStatus.NOT_IMPLEMENTED).body("This method is not implemented");
	}
	
	@GetMapping("/getmethod503")
	public ResponseEntity<String> method5003()
	{
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("this server is temporrarily not avaiable");
	}
	
	@PutMapping("/putmethod")
	public Table1 putmethod(@RequestParam("id") Long id,@RequestBody Table1 newdata) {
		return service.putmethod(id, newdata);
	}
	
	@PatchMapping("patch")
	public Table1 patchmethod(@RequestParam("id") Long id,@RequestBody Map<String,Object> newdata) {
		return service.patch(id, newdata);
	}
	
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> delete(@PathVariable("id") Long id) {
		service.delete(id);
		return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
	}
	
	
	@GetMapping("join")
	public List<BrandE> joine(){
		return service.jointable();
	}
	
	@PostMapping("postvalue")
	public BrandE postjoin(@RequestBody BrandE data)
	{
		return service.addtable(data);
	}
	
	@GetMapping("/err1")
	public int arth() {
		return 10/0;
	}
	
	@ExceptionHandler(ArithmeticException.class)
	public String ex1(ArithmeticException e)
	{
		return "zero value to divid is called arithmeticexception";
	}
	
	@GetMapping("/err2")
	public int nullpoint()
	{
		String a = null;
		return a.length();
	}
	
	@ExceptionHandler(NullPointerException.class)
	public String ex2(NullPointerException e) {
		return "String value have null they can run to throw exception";
	}
	
	@GetMapping("/err3")
	public String index()
	{
		String a[]= {"one","two","three"};
		return a[7];
	}
	
	@GetMapping("/custom")
	public String custom()
	{
		int age = 15;
		if(age<18)
		{
			throw new CustomEx("Age is not eligible");
		}
		else {
			return "eligible";
		}
	}
	
	@GetMapping("/customex/{id}")
	public String customex(@PathVariable("id") Long id)
	{
		if(id<=1)
		{
			throw new CustomEx("The use id "+id+" not vaild so try new one");
		}
		else {
			return "Student has found";
		}
	}
}







