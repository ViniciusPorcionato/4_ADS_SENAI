package com.example.imagemPecas.application.images;

import com.example.imagemPecas.domain.entity.Image;
import com.example.imagemPecas.domain.enums.ImageExtension;
import com.example.imagemPecas.domain.service.ImageService;
import org.junit.jupiter.api.Test;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class ImageDownloadTest {
    @Test
    void fileNameUsesDotAndLowercaseExtension() {
        for (var extension : ImageExtension.values()) {
            var image = Image.builder().name("Placa mãe").extension(extension).build();
            assertEquals("Placa mãe." + extension.name().toLowerCase(java.util.Locale.ROOT), image.getFileName());
        }
    }

    @Test
    void downloadPreservesBytesAndAccentedFileName() throws Exception {
        byte[] bytes = { (byte) 0xff, (byte) 0xd8, (byte) 0xff };
        var image = Image.builder().name("Placa mãe").extension(ImageExtension.JPEG)
                .size((long) bytes.length).file(bytes).build();
        var service = mock(ImageService.class);
        when(service.getById("download-test")).thenReturn(Optional.of(image));
        var mvc = MockMvcBuilders.standaloneSetup(new ImagesController(service, new ImageMapper())).build();

        var response = mvc.perform(get("/v1/images/download-test"))
                .andExpect(status().isOk())
                .andExpect(content().contentType("image/jpeg"))
                .andExpect(content().bytes(bytes))
                .andReturn().getResponse();

        var disposition = ContentDisposition.parse(response.getHeader(HttpHeaders.CONTENT_DISPOSITION));
        assertTrue(disposition.isAttachment());
        assertEquals("Placa mãe.jpeg", disposition.getFilename());
    }
}
