package com.example.imagemPecas.application.images;

import org.junit.jupiter.api.Test;
import tools.jackson.databind.json.JsonMapper;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.assertEquals;

class ImageDTOTest {
    @Test
    void serializesUploadDateInBrazilianFormat() {
        var image = ImageDTO.builder()
                .name("Memória RAM")
                .size(1024L)
                .uploadDate(LocalDate.of(2026, 11, 19))
                .build();
        var mapper = JsonMapper.builder().build();

        var json = mapper.readTree(mapper.writeValueAsString(image));

        assertEquals("19/11/2026", json.get("uploadDate").asString());
        assertEquals(1024L, json.get("size").asLong());
    }
}
