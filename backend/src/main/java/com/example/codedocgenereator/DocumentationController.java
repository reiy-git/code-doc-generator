package com.example.codedocgenereator;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://domain")
public class DocumentationController {

    private final DocumentationService documentationService;

    public DocumentationController(DocumentationService documentationService) {
        this.documentationService = documentationService;
    }

    @PostMapping("/generate")
    public DocumentationResponse responseController(@RequestBody DocumentationRequest documentationRequest) {
        String documentation = documentationService.generateDocumentation(documentationRequest.getCode(), documentationRequest.getLanguage());
        return new DocumentationResponse(documentation);
    }

}









