package com.example.codedocgenereator;
@lombok.Data

public class DocumentationResponse {
    private String documentation;

    public DocumentationResponse (String documentation){
        this.documentation = documentation;
    }
}
