package com.example.codedocgenereator;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import java.util.Map;

@Service
public class DocumentationService {

        @Value("${gemini.api.key}")
        private String apiKey;

        private final RestTemplate restTemplate = new RestTemplate();

        public String generateDocumentation(String code, String language) {

                // Build a short prompt including the language and code
                String prompt = "You are a senior technical documentation writer. Generate professional Markdown documentation for the provided "
                                + (language == null ? "" : language)
                                + " code. Include: Overview, Parameters or Fields, Methods or Functions with descriptions, Complexity analysis, and a Usage Example. Return only the Markdown, no extra commentary.\n\n"
                                + (code == null ? "" : code);

                // Endpoint using the API key; adjust model name if needed for your account
                String url = "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key="
                                + apiKey;

                // Minimal JSON body following the Gemini 'contents.parts' shape
                Map<String, Object> body = Map.of(
                                "contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))));

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);

                HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

                try {
                        String rawResponse = restTemplate.postForObject(url, request, String.class);
                        
                        ObjectMapper mapper = new ObjectMapper();
                        Map<String, Object> responseMap = mapper.readValue(rawResponse, Map.class);

                        List<Map> candidates = (List<Map>) responseMap.get("candidates");
                        Map content = (Map) candidates.get(0).get("content");
                        List<Map> parts = (List<Map>) content.get("parts");
                        String markdownText = (String) parts.get(0).get("text");

                        return markdownText;
                } catch (Exception e) {
                        return "Error generating documentation: " + e.getMessage();
                }

        }
}
