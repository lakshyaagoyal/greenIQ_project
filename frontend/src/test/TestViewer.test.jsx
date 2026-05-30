import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TestViewer from "../Components/student/TestViewer";
import { getTestQuestions } from "../api/test";

// Mock the API module - this intercepts BOTH imports in the test file
// AND imports in the TestViewer component
vi.mock("../api/test", () => ({
  getTestQuestions: vi.fn(),
  submitTestAnswers: vi.fn(),
}));

vi.mock("react-hot-toast", () => ({
  default: { success: vi.fn(), error: vi.fn() },
  toast: { success: vi.fn(), error: vi.fn() },
}));

// Correct path for Loading component from src/test/
vi.mock("../Components/Loading", () => ({
  default: () => <div data-testid="loading">Loading...</div>,
}));

const mockQuestions = {
  success: true,
  message: {
    testId: "test-1",
    title: "Math Test",
    questions: [
      {
        id: "q1",
        question: "What is 2+2?",
        options: ["3", "4", "5"],
        order: 1,
      },
      {
        id: "q2",
        question: "What is 10/2?",
        options: ["3", "5", "4"],
        order: 2,
      },
    ],
  },
};

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

function renderTestViewer(props = {}) {
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TestViewer
          testId="test-1"
          testTitle="Math Test"
          onClose={vi.fn()}
          {...props}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

describe("TestViewer Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the modal with the test title", async () => {
    getTestQuestions.mockResolvedValue(mockQuestions);
    renderTestViewer();
    await waitFor(() => {
      expect(screen.getByText("Math Test")).toBeInTheDocument();
    });
  });

  it("shows loading state initially", () => {
    getTestQuestions.mockImplementation(() => new Promise(() => {}));
    renderTestViewer();
    expect(screen.getByTestId("loading")).toBeInTheDocument();
  });

  it("renders test questions after loading", async () => {
    getTestQuestions.mockResolvedValue(mockQuestions);
    renderTestViewer();
    await waitFor(() => {
      expect(screen.getByText(/What is 2\+2\?/)).toBeInTheDocument();
      expect(screen.getByText(/What is 10\/2\?/)).toBeInTheDocument();
    });
  });

  it("renders answer options for each question", async () => {
    getTestQuestions.mockResolvedValue(mockQuestions);
    renderTestViewer();
    await waitFor(() => {
      const threes = screen.getAllByText("3");
      expect(threes.length).toBeGreaterThanOrEqual(2);
    });
  });

  it("shows answer all questions prompt", async () => {
    getTestQuestions.mockResolvedValue(mockQuestions);
    renderTestViewer();
    await waitFor(() => {
      expect(screen.getByText(/Answer all/i)).toBeInTheDocument();
    });
  });

  it('shows "No questions available" when questions array is empty', async () => {
    getTestQuestions.mockResolvedValue({
      success: true,
      message: { questions: [] },
    });
    renderTestViewer();
    await waitFor(() => {
      expect(
        screen.getByText("No questions available for this test.")
      ).toBeInTheDocument();
    });
  });

  it("has a close button", async () => {
    getTestQuestions.mockResolvedValue(mockQuestions);
    renderTestViewer();
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /close test viewer/i })
      ).toBeInTheDocument();
    });
  });

  it("shows Cancel and Submit Test buttons when questions are loaded", async () => {
    getTestQuestions.mockResolvedValue(mockQuestions);
    renderTestViewer();
    await waitFor(() => {
      expect(screen.getByText("Cancel")).toBeInTheDocument();
      expect(screen.getByText("Submit Test")).toBeInTheDocument();
    });
  });
});
