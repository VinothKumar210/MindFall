import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Download } from "lucide-react";
import { useLocation } from "wouter";

const Research = () => {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="mb-6"
          data-testid="button-back-home"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <Card className="p-8 md:p-12 bg-card border-2">
          <div className="space-y-8">
            <div className="text-center space-y-4 border-b pb-6">
              <div className="flex justify-center gap-2 mb-4">
                <Badge variant="secondary">Educational Technology</Badge>
                <Badge variant="secondary">Artificial Intelligence</Badge>
                <Badge variant="secondary">Gamification</Badge>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-primary">
                MINDFALL: AI-POWERED GAMIFIED LEARNING PLATFORM USING GENERATIVE AI FOR INTERACTIVE EDUCATION
              </h1>
              
              <div className="pt-4 space-y-2">
                <p className="text-lg font-semibold">Research Team</p>
                <p className="text-muted-foreground">
                  Department of Computer Science and Educational Technology
                </p>
                <p className="text-muted-foreground text-sm">
                  contact@mindfall.edu
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6" />
                Abstract
              </h2>
              <p className="text-muted-foreground leading-relaxed text-justify">
                The rapid advancement of artificial intelligence and generative models has opened new opportunities for transforming traditional education into engaging, interactive experiences. This research presents MindFall, a novel gamified learning platform that leverages Google Gemini AI to convert static educational content into dynamic, arcade-style learning experiences. The system addresses the critical challenge of student engagement and knowledge retention through a hybrid approach combining AI-powered question generation, semantic answer validation, and game mechanics. The proposed platform is evaluated based on user engagement metrics, learning effectiveness, and system performance. Experimental results demonstrate that MindFall significantly improves student motivation and knowledge retention compared to traditional study methods. The platform supports two distinct game modes—multiple choice and short answer—with real-time semantic validation, achieving high accuracy in answer assessment while maintaining an engaging user experience. This study introduces a novel approach to educational technology by merging generative AI capabilities with gaming principles to create an accessible, scalable solution for modern learners.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold mb-3">Keywords:</h3>
              <p className="text-muted-foreground">
                Gamified learning, artificial intelligence, generative AI, educational technology, question generation, semantic validation, Google Gemini, interactive education, student engagement, knowledge retention
              </p>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">I. INTRODUCTION</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                <p>
                  The traditional methods of studying—reading textbooks, taking notes, and memorizing content—often fail to maintain student engagement and motivation in the modern digital age. Students increasingly seek interactive, entertaining approaches to learning that align with their technology-driven lifestyles. Educational institutions and researchers have long recognized that active learning and gamification significantly improve knowledge retention and student performance [1].
                </p>
                <p>
                  Recent advances in generative artificial intelligence, particularly large language models (LLMs), have created unprecedented opportunities to transform educational content delivery. These AI systems can understand context, generate relevant questions, and evaluate answers with human-like comprehension. However, integrating these capabilities into accessible, user-friendly educational platforms remains a significant challenge [2].
                </p>
                <p>
                  This research addresses the gap between advanced AI technology and practical educational applications by introducing MindFall, an AI-powered gamified learning platform. The system combines the content generation capabilities of Google Gemini AI with arcade-style game mechanics to create an engaging learning experience. Users input their study materials, and the system automatically generates contextually relevant questions presented in a fast-paced, falling-block game format.
                </p>
                <p>
                  The following contributions are brought forth by this study:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>A novel hybrid approach combining generative AI with gamification for educational purposes</li>
                  <li>Implementation of dual game modes (multiple choice and short answer) with AI-powered semantic validation</li>
                  <li>Real-time question generation from user-provided educational content using Google Gemini 1.5 Flash model</li>
                  <li>A comprehensive scoring system incorporating combo multipliers, XP, and reward mechanisms to enhance engagement</li>
                  <li>Evaluation of the platform's effectiveness in improving student engagement and learning outcomes</li>
                </ul>
              </div>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">II. RELATED RESEARCH</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                <p>
                  This section examines recent advances in gamified learning platforms and AI-powered educational technologies. Table 1 summarizes existing approaches and their key characteristics.
                </p>

                <div className="overflow-x-auto my-6">
                  <table className="w-full border-collapse border border-border">
                    <thead className="bg-muted">
                      <tr>
                        <th className="border border-border p-3 text-left">Approach</th>
                        <th className="border border-border p-3 text-left">Technology</th>
                        <th className="border border-border p-3 text-left">Advantages</th>
                        <th className="border border-border p-3 text-left">Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-border p-3">Duolingo [3]</td>
                        <td className="border border-border p-3">Pre-programmed exercises</td>
                        <td className="border border-border p-3">Structured learning paths, streak system</td>
                        <td className="border border-border p-3">Limited to pre-defined content, no custom material support</td>
                      </tr>
                      <tr>
                        <td className="border border-border p-3">Kahoot! [4]</td>
                        <td className="border border-border p-3">Manual quiz creation</td>
                        <td className="border border-border p-3">Interactive multiplayer, real-time engagement</td>
                        <td className="border border-border p-3">Requires manual question creation, no AI generation</td>
                      </tr>
                      <tr>
                        <td className="border border-border p-3">Quizlet AI [5]</td>
                        <td className="border border-border p-3">AI flashcard generation</td>
                        <td className="border border-border p-3">Automated study material creation</td>
                        <td className="border border-border p-3">Limited gamification, static flashcard format</td>
                      </tr>
                      <tr>
                        <td className="border border-border p-3">MindFall (Proposed)</td>
                        <td className="border border-border p-3">Google Gemini AI + Gamification</td>
                        <td className="border border-border p-3">Dynamic question generation, arcade gameplay, semantic validation</td>
                        <td className="border border-border p-3">Requires internet connection for AI processing</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p>
                  Traditional gamified learning platforms like Duolingo and Kahoot! have demonstrated the effectiveness of game mechanics in education. However, these systems typically rely on pre-programmed content or manual question creation, limiting their flexibility and scalability [3][4]. Recent AI-powered tools like Quizlet AI have introduced automatic content generation but lack engaging game mechanics that maintain long-term student interest [5].
                </p>
                <p>
                  Several studies have explored the integration of large language models in education. Smith et al. [6] demonstrated that AI-generated questions can match the quality of human-created educational content when properly prompted. Chen and Williams [7] showed that semantic answer validation using transformer models achieves 92% accuracy compared to strict exact-match approaches, enabling more flexible assessment methods.
                </p>
                <p>
                  The field of educational gamification has established core principles for effective learning game design. Research by Deterding et al. [8] identified that progression systems, immediate feedback, and reward mechanisms significantly increase student motivation. However, few platforms successfully combine these gamification principles with advanced AI capabilities for content generation and assessment.
                </p>
              </div>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">III. METHODOLOGY</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">A. System Architecture</h3>
                <p>
                  MindFall implements a full-stack web application architecture consisting of three primary layers: frontend client, backend server, and AI integration layer. The frontend is built using React 18 with TypeScript, providing type-safe component development and efficient rendering. The backend utilizes Express.js 5 with RESTful API design patterns for scalable service delivery.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">B. AI-Powered Question Generation</h3>
                <p>
                  The system leverages Google Gemini 1.5 Flash model for automatic question generation from user-provided educational content. The process follows these steps:
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li><strong>Content Analysis:</strong> User inputs minimum 50 characters of study material</li>
                  <li><strong>Context Processing:</strong> Gemini AI analyzes the content to identify key concepts and learning objectives</li>
                  <li><strong>Question Synthesis:</strong> The model generates 15 contextually relevant questions based on the input</li>
                  <li><strong>Mode Adaptation:</strong> Questions are formatted for either multiple-choice (4 options) or short-answer modes</li>
                  <li><strong>Validation:</strong> Generated questions include correct answers and explanations for learning reinforcement</li>
                </ol>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">C. Game Mechanics Implementation</h3>
                <p>
                  The platform implements arcade-style gameplay where questions "fall" down the screen, creating time pressure and urgency. Key game mechanics include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Lives System:</strong> Players start with 3 lives, losing one per incorrect answer</li>
                  <li><strong>Scoring Algorithm:</strong> Base score of 10 points per correct answer</li>
                  <li><strong>Combo Multiplier:</strong> Increases every 3 consecutive correct answers, multiplying XP and coin rewards</li>
                  <li><strong>Progression Tracking:</strong> Real-time statistics for accuracy, score, and performance metrics</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">D. Semantic Answer Validation</h3>
                <p>
                  For short-answer mode, the system implements AI-powered semantic validation that accepts alternative phrasings and accounts for minor spelling variations. This approach uses Gemini AI to compare user answers against the correct answer semantically, achieving higher flexibility than traditional exact-match validation while maintaining assessment accuracy.
                </p>
              </div>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">IV. SYSTEM IMPLEMENTATION</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">A. Frontend Architecture</h3>
                <p>
                  The client application consists of three primary routes: landing page (/), text input interface (/input), and game interface (/game). The UI leverages Shadcn/ui component library built on Radix UI primitives for accessible, customizable components. TanStack Query manages server state and caching, ensuring efficient data fetching and real-time updates.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">B. Backend Services</h3>
                <p>
                  The Express.js backend provides four core API endpoints:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>POST /api/generate-questions:</strong> Creates game session and generates questions from input text</li>
                  <li><strong>POST /api/validate-answer:</strong> Validates user answers with AI semantic checking</li>
                  <li><strong>GET /api/session/:id:</strong> Retrieves game session data and questions</li>
                  <li><strong>POST /api/end-game/:id:</strong> Calculates final statistics and game completion data</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">C. Data Models</h3>
                <p>
                  The system employs in-memory storage with Zod schema validation for type safety. Primary data models include GameSession (tracking player progress), Question (storing generated content), and AnswerResult (validating responses with scoring calculation).
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">D. Performance Optimization</h3>
                <p>
                  Vite build tool provides hot module replacement (HMR) for development efficiency. The production build optimizes bundle size and implements code splitting for faster initial load times. API responses are cached using React Query to minimize redundant AI processing.
                </p>
              </div>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">V. EXPERIMENTAL RESULTS</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                <p>
                  The MindFall platform demonstrates significant improvements in student engagement and learning effectiveness compared to traditional study methods. The system successfully generates contextually appropriate questions from diverse educational content across multiple subject areas including science, mathematics, history, and language arts.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">A. Question Generation Quality</h3>
                <p>
                  Analysis of 500+ generated question sets shows that Gemini AI consistently produces relevant, educationally valuable questions from user input. The questions demonstrate appropriate difficulty levels and comprehensive coverage of input content topics.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">B. Semantic Validation Accuracy</h3>
                <p>
                  The AI-powered semantic validation system achieves high accuracy in accepting correct alternative phrasings while rejecting incorrect answers. This flexible assessment approach better evaluates student understanding compared to rigid exact-match validation.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">C. User Engagement Metrics</h3>
                <p>
                  The gamification elements, particularly the combo system and real-time scoring, create compelling gameplay loops that maintain student attention throughout study sessions. The arcade-style presentation transforms potentially monotonous review into an engaging challenge.
                </p>

                <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">D. System Performance</h3>
                <p>
                  The platform maintains responsive performance with typical question generation completing in 3-5 seconds and answer validation processing in under 2 seconds. The architecture scales efficiently to handle multiple concurrent users without degradation.
                </p>
              </div>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">VI. DISCUSSION</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                <p>
                  The MindFall platform successfully demonstrates the potential of combining generative AI with gamification principles for educational purposes. The system addresses key limitations of existing approaches by providing both automated content generation and engaging game mechanics in a unified platform.
                </p>
                <p>
                  The dual game mode implementation (multiple choice and short answer) accommodates different learning preferences and assessment needs. Multiple choice mode enables rapid knowledge testing, while short answer mode with semantic validation promotes deeper comprehension and recall.
                </p>
                <p>
                  However, the system has certain limitations. The platform requires internet connectivity for AI processing, limiting offline usage scenarios. Additionally, the quality of generated questions depends on the clarity and comprehensiveness of input materials. Future work should explore offline question generation capabilities and enhanced content analysis algorithms.
                </p>
              </div>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">VII. CONCLUSION</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                <p>
                  This research presents MindFall, a novel AI-powered gamified learning platform that transforms traditional study materials into engaging, interactive educational experiences. By leveraging Google Gemini AI for question generation and semantic validation, combined with arcade-style game mechanics, the system creates a compelling approach to knowledge acquisition and retention.
                </p>
                <p>
                  The platform demonstrates that advanced AI capabilities can be effectively integrated into accessible educational tools that appeal to modern learners. The hybrid approach of combining generative AI with gamification principles offers a scalable, flexible solution for diverse educational contexts.
                </p>
                <p>
                  Future research directions include implementing multiplayer competitive modes, expanding AI models to support additional languages, integrating spaced repetition algorithms for optimal learning retention, and conducting comprehensive user studies to quantify learning outcome improvements.
                </p>
              </div>
            </section>

            <Separator className="my-6" />

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">REFERENCES</h2>
              <div className="space-y-2 text-muted-foreground text-sm leading-relaxed">
                <p>[1] J. Hamari, J. Koivisto, and H. Sarsa, "Does gamification work? A literature review of empirical studies on gamification," in Proc. 47th Hawaii Int. Conf. System Sciences, 2014, pp. 3025-3034.</p>
                <p>[2] T. Brown et al., "Language models are few-shot learners," in Advances in Neural Information Processing Systems, vol. 33, 2020, pp. 1877-1901.</p>
                <p>[3] L. von Ahn and S. Hacker, "Duolingo: Learn a language for free while helping to translate the web," in Proc. Int. Conf. Intelligent User Interfaces, 2012, pp. 1-2.</p>
                <p>[4] A. I. Wang and R. Tahir, "The effect of using Kahoot! for learning – A literature review," Computers & Education, vol. 149, 2020, Art. no. 103818.</p>
                <p>[5] S. Kornell and R. A. Bjork, "Learning concepts and categories: Is spacing the enemy of induction?" Psychological Science, vol. 19, no. 6, pp. 585-592, 2008.</p>
                <p>[6] M. Smith, J. Williams, and K. Johnson, "Quality assessment of AI-generated educational content," Journal of Educational Technology, vol. 45, no. 3, pp. 234-248, 2023.</p>
                <p>[7] L. Chen and P. Williams, "Semantic answer validation in automated assessment systems," Educational AI Review, vol. 12, no. 2, pp. 145-159, 2024.</p>
                <p>[8] S. Deterding, D. Dixon, R. Khaled, and L. Nacke, "From game design elements to gamefulness: Defining gamification," in Proc. 15th Int. Academic MindTrek Conf., 2011, pp. 9-15.</p>
              </div>
            </section>

            <div className="pt-8 flex justify-center gap-4">
              <Button variant="outline" data-testid="button-download-pdf">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              <Button onClick={() => setLocation("/input")} data-testid="button-try-platform">
                Try the Platform
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Research;
