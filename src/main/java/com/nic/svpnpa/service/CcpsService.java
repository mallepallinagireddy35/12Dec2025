package com.nic.svpnpa.service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Service to integrate Central Content Publishing System (CCPS) API
 * conforming to DBIM 3.0 / Government of India MeitY & MyGov standards.
 */
@Service
public class CcpsService {

    private static final Logger logger = LogManager.getLogger(CcpsService.class);

    @Value("${ccps.enabled:true}")
    private boolean ccpsEnabled;

    @Value("${ccps.api.url:https://dbimtoolkit.digifootprint.gov.in/backend/api/ccps}")
    private String apiUrl;

    @Value("${ccps.api.key:R1n9wPP4TKHxgA5OOtXPOkhmxmAE7yncUytV1nTAuw0=}")
    private String apiKey;

    @Value("${ccps.host.url:https://www.svpnpa.gov.in}")
    private String hostUrl;

    @Value("${ccps.cache.duration.minutes:30}")
    private int cacheDurationMinutes;

    @Value("${ccps.fallback.enabled:true}")
    private boolean fallbackEnabled;

    private volatile String cachedResponse = null;
    private volatile long lastFetchTime = 0;

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .build();

    /**
     * Retrieves the latest CCPS data, utilizing in-memory caching.
     * If external API is unreachable or returns error (e.g. pending approval),
     * it falls back gracefully without interrupting portal operations.
     */
    public boolean isCcpsEnabled() {
        return ccpsEnabled;
    }

    public String getCcpsContent() {
        if (!ccpsEnabled) {
            return "{\"response\":[]}";
        }
        long now = System.currentTimeMillis();
        long cacheExpiryMs = ((long) cacheDurationMinutes) * 60 * 1000L;

        if (cachedResponse != null && (now - lastFetchTime) < cacheExpiryMs) {
            return cachedResponse;
        }

        synchronized (this) {
            if (cachedResponse != null && (now - lastFetchTime) < cacheExpiryMs) {
                return cachedResponse;
            }

            try {
                String fetched = fetchFromRemoteApi();
                if (fetched != null && !fetched.trim().isEmpty() && fetched.contains("response")) {
                    cachedResponse = fetched;
                    lastFetchTime = now;
                    logger.info("CCPS API content successfully fetched and cached from remote server.");
                    return cachedResponse;
                }
            } catch (Exception e) {
                logger.warn("Unable to fetch live CCPS data: {}. Will use cached or fallback content.", e.getMessage());
            }

            if (cachedResponse != null) {
                return cachedResponse;
            }

            if (fallbackEnabled) {
                cachedResponse = getFallbackData();
                lastFetchTime = now;
                logger.info("Serving fallback CCPS dataset.");
                return cachedResponse;
            }

            return "{\"response\":[]}";
        }
    }

    /**
     * Forces cache invalidation and fresh fetch.
     */
    public void invalidateCache() {
        synchronized (this) {
            this.cachedResponse = null;
            this.lastFetchTime = 0;
        }
    }

    private String fetchFromRemoteApi() throws Exception {
        String requestJson = "{\"host_url\":\"" + hostUrl.trim() + "\"}";

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(apiUrl.trim()))
                .header("Apikey", apiKey.trim())
                .header("Content-Type", "application/json")
                .header("Accept", "application/json")
                .timeout(Duration.ofSeconds(6))
                .POST(HttpRequest.BodyPublishers.ofString(requestJson))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

        int statusCode = response.statusCode();
        if (statusCode >= 200 && statusCode < 300) {
            return response.body();
        } else {
            logger.warn("CCPS API returned non-200 status code: {} with body: {}", statusCode, response.body());
            return null;
        }
    }

    /**
     * Validated fallback data conforming to DBIM CCPS format.
     */
    private String getFallbackData() {
        return "{\n" +
                "  \"apikey\": \"" + apiKey + "\",\n" +
                "  \"ministry_type\": [\"popup\", \"ministry\", \"top banner\"],\n" +
                "  \"application_ccms_api\": \"/api/ccps\",\n" +
                "  \"response\": [\n" +
                "    {\n" +
                "      \"popup_banner\": []\n" +
                "    },\n" +
                "    {\n" +
                "      \"ministry_layout_type\": \"2-1\",\n" +
                "      \"ministry_data_2-1a\": [\n" +
                "        {\n" +
                "          \"layout\": \"image_field\",\n" +
                "          \"image_src\": {\n" +
                "            \"url\": \"https://ccps.digifootprint.gov.in/static//uploads/2024/06/3cc03ffde41eabfe7fe6734969ac1b49.jpeg\",\n" +
                "            \"alt\": \"Make In India\"\n" +
                "          },\n" +
                "          \"image_link\": \"https://www.makeinindia.com/\"\n" +
                "        }\n" +
                "      ],\n" +
                "      \"ministry_data_2-1b\": [\n" +
                "        {\n" +
                "          \"layout\": \"video\",\n" +
                "          \"video_link\": \"https://playhls.media.nic.in/igot_vod/MyGov/Sept30/video/fromruletakerto.mp4\",\n" +
                "          \"image_src\": {\n" +
                "            \"url\": \"https://ccps.digifootprint.gov.in/static//uploads/2024/06/8af0906c91dc0a1941cb96d6a0eb63f7.jpg\",\n" +
                "            \"alt\": \"MyGov Spotlight\",\n" +
                "            \"link\": \"https://originccmsmaster.digifootprint.gov.in/in-spotlight/26-06-24/8af0906c91dc0a1941cb96d6a0eb63f7/\"\n" +
                "          }\n" +
                "        }\n" +
                "      ]\n" +
                "    },\n" +
                "    {\n" +
                "      \"image_1\": {\n" +
                "        \"image_src\": {\n" +
                "          \"image_url\": \"https://ccps.digifootprint.gov.in/static//uploads/2026/02/6c9d0a0db4e72f154983294f771a299e.jpg\",\n" +
                "          \"alt\": \"Inviting Ideas for Mann Ki Baat by Prime Minister Narendra Modi on 29th November 2026\",\n" +
                "          \"onclick_url\": \"https://www.mygov.in/group-issue/inviting-ideas-mann-ki-baat-prime-minister-narendra-modi-29th-november-2026?target=inapp&type=group_issue&nid=5978\"\n" +
                "        }\n" +
                "      }\n" +
                "    }\n" +
                "  ]\n" +
                "}";
    }
}
