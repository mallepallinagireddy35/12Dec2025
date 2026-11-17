package com.nic.svpnpa;

import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.sql.*;

public class TestDecode503 {
    public static void main(String[] args) {
        try {
            Class.forName("org.postgresql.Driver");
            Connection conn = DriverManager.getConnection("jdbc:postgresql://localhost:5432/svpnpa_oct2026?useSSL=false", "postgres", "root");
            
            for (int objId : new int[]{503, 504}) {
                PreparedStatement ps = conn.prepareStatement("select lang, data::text, object_title from objects where object_id=? order by lang");
                ps.setInt(1, objId);
                ResultSet rs = ps.executeQuery();
                while (rs.next()) {
                    String lang = rs.getString(1);
                    String raw = rs.getString(2);
                    String title = rs.getString(3);
                    System.out.println("Testing objId=" + objId + ", lang=" + lang + ", title=" + title + ", rawLength=" + (raw != null ? raw.length() : 0));
                    if (raw == null) continue;
                    raw = raw.replaceAll("mvnr", "'");
                    String toDecode;
                    if (raw.startsWith("\"[") && raw.endsWith("]\"")) {
                        toDecode = raw.substring(2, raw.length() - 2);
                    } else if (raw.startsWith("[") && raw.endsWith("]")) {
                        toDecode = raw.substring(1, raw.length() - 1);
                    } else {
                        toDecode = raw;
                    }
                    try {
                        String decoded = URLDecoder.decode(toDecode, StandardCharsets.UTF_8.name());
                        System.out.println("  SUCCESS! decodedLength=" + decoded.length() + ", start=" + decoded.substring(0, Math.min(50, decoded.length())));
                    } catch (Exception ex) {
                        System.out.println("  FAILED to decode: " + ex.getClass().getName() + " - " + ex.getMessage());
                        // Find where the invalid % pattern is
                        findInvalidPercent(toDecode);
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    private static void findInvalidPercent(String s) {
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '%') {
                if (i + 2 >= s.length()) {
                    System.out.println("    Invalid % at end: pos=" + i + ", context=" + s.substring(Math.max(0, i - 10)));
                } else {
                    char c1 = s.charAt(i + 1);
                    char c2 = s.charAt(i + 2);
                    boolean valid = isHex(c1) && isHex(c2);
                    if (!valid) {
                        System.out.println("    Invalid % hex: pos=" + i + ", seq=%" + c1 + c2 + ", context=" + s.substring(Math.max(0, i - 10), Math.min(s.length(), i + 15)));
                    }
                }
            }
        }
    }
    
    private static boolean isHex(char c) {
        return (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F');
    }
}
