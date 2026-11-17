package com.nic.svpnpa;

import java.io.StringWriter;
import java.nio.charset.StandardCharsets;
import java.net.URLDecoder;
import java.util.*;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;
import org.thymeleaf.templateresolver.ClassLoaderTemplateResolver;

public class TestThymeleafRender {
    public static void main(String[] args) throws Exception {
        ClassLoaderTemplateResolver resolver = new ClassLoaderTemplateResolver();
        resolver.setPrefix("templates/");
        resolver.setSuffix(".html");
        resolver.setCharacterEncoding("UTF-8");
        resolver.setTemplateMode("HTML");
        
        TemplateEngine engine = new TemplateEngine();
        engine.setTemplateResolver(resolver);
        
        Context ctx = new Context();
        ctx.setVariable("data", "<p><b>Test Paragraph Content</b></p>");
        ctx.setVariable("data_hi", null);
        ctx.setVariable("object_id", 504);
        ctx.setVariable("object_title", "About SVPNPA");
        
        StringWriter writer = new StringWriter();
        engine.process("paragraph", ctx, writer);
        String html = writer.toString();
        
        int idx = html.indexOf("<textarea");
        int endIdx = html.indexOf("</textarea>", idx);
        System.out.println("RENDERED TEXTAREA:");
        System.out.println(html.substring(idx, endIdx + 11));
    }
}
