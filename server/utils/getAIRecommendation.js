export async function getAIRecommendation(req, res, userPrompt, products) {
  const API_KEY = process.env.GEMINI_API_KEY;
  const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

  try {
    const geminiPrompt = `
        You are a product recommendation assistant. Here is a list of available products:
        ${JSON.stringify(products, null, 2)}

        Based on the following user request, filter and suggest the best matching products:
        "${userPrompt}"

        Instructions:
        1. Analyze the user's request and match it with product names, descriptions, and categories
        2. Return ONLY the products that match the user's request
        3. If no products match, return an empty array []
        4. Return the response as a valid JSON array of product objects
        5. Do not include any explanations, markdown code blocks, or additional text

        Example response format:
        [{"id": 1, "name": "Product Name", "description": "...", "price": 100, "category": "...", ...}]
    `;

    const response = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: geminiPrompt }] }],
      }),
    });

    const data = await response.json();
    const aiResponseText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    const cleanedText = aiResponseText.replace(/```json|```/g, ``).trim();

    if (!cleanedText) {
      return res
        .status(500)
        .json({ success: false, message: "AI response is empty or invalid." });
    }

    let parsedProducts;
    try {
      parsedProducts = JSON.parse(cleanedText);
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, message: "Failed to parse AI response" });
    }
    return { success: true, products: parsedProducts };
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error." });
  }
}
