import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;

public class LanguageTranslator {

    public static String translate(String text, String sourceLang, String targetLang) {
        try {
            String encodedText = URLEncoder.encode(text, "UTF-8");

            String urlStr = "https://translate.googleapis.com/translate_a/single?client=gtx"
                    + "&sl=" + sourceLang
                    + "&tl=" + targetLang
                    + "&dt=t&q=" + encodedText;

            URL url = new URL(urlStr);
            HttpURLConnection connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("GET");

            BufferedReader reader = new BufferedReader(
                    new InputStreamReader(connection.getInputStream(), "UTF-8"));

            StringBuilder response = new StringBuilder();
            String line;

            while ((line = reader.readLine()) != null) {
                response.append(line);
            }

            reader.close();

            String result = response.toString();

            // Extract translated text
            String translatedText = result.split("\"")[1];

            return translatedText;

        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    public static void main(String[] args) {

        java.util.Scanner sc = new java.util.Scanner(System.in);

        System.out.println("===== Language Translator =====");

        System.out.print("Enter text: ");
        String text = sc.nextLine();

        System.out.print("Source Language (e.g. auto, en, hi): ");
        String source = sc.nextLine();

        System.out.print("Target Language (e.g. hi, en, fr): ");
        String target = sc.nextLine();

        String translated = translate(text, source, target);

        System.out.println("\nOriginal Text: " + text);
        System.out.println("Translated Text: " + translated);

        sc.close();
    }
}