package com.nic.svpnpa.controller;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.nic.svpnpa.service.CcpsService;

/**
 * Controller to expose CCPS endpoints for homepage rendering.
 */
@RestController
@RequestMapping("/api/ccps")
public class CcpsController {

    private static final Logger logger = LogManager.getLogger(CcpsController.class);

    @Autowired
    private CcpsService ccpsService;

    @Value("${ccps.top-banner.mode:standalone}")
    private String topBannerMode;

    @GetMapping(value = "/config", produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public ResponseEntity<String> getCcpsConfig() {
        boolean enabled = ccpsService.isCcpsEnabled();
        String mode = (topBannerMode != null && "carousel".equalsIgnoreCase(topBannerMode.trim()))
                ? "carousel"
                : "standalone";
        return ResponseEntity.ok("{\"enabled\":" + enabled + ",\"topBannerMode\":\"" + mode + "\"}");
    }

    @GetMapping(value = "/content", produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public ResponseEntity<String> getCcpsContent() {
        try {
            String content = ccpsService.getCcpsContent();
            return ResponseEntity.ok(content);
        } catch (Exception e) {
            logger.error("Error retrieving CCPS content: {}", e.getMessage(), e);
            return ResponseEntity.ok("{\"response\":[]}");
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<String> refreshCcpsContent() {
        try {
            ccpsService.invalidateCache();
            String refreshed = ccpsService.getCcpsContent();
            return ResponseEntity.ok("{\"status\":\"success\",\"message\":\"CCPS cache refreshed\"}");
        } catch (Exception e) {
            logger.error("Error refreshing CCPS cache: {}", e.getMessage(), e);
            return ResponseEntity.internalServerError().body("{\"status\":\"error\",\"message\":\"" + e.getMessage() + "\"}");
        }
    }
}
