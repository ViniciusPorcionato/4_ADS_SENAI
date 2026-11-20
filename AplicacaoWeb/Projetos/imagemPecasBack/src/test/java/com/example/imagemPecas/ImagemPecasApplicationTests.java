package com.example.imagemPecas;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
		"spring.datasource.url=jdbc:h2:mem:application-test;DB_CLOSE_DELAY=-1",
		"spring.datasource.driver-class-name=org.h2.Driver",
		"spring.datasource.username=sa",
		"spring.datasource.password=",
		"spring.jpa.database=H2",
		"spring.jpa.hibernate.ddl-auto=create-drop"
})
class ImagemPecasApplicationTests {

	@Test
	void contextLoads() {
	}

}
