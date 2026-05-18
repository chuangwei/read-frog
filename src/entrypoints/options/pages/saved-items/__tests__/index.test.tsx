// @vitest-environment jsdom
import type { SavedItem } from "@/types/saved-item"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { SidebarProvider } from "@/components/ui/base-ui/sidebar"
import { SavedItemsPage } from ".."

const sendMessageMock = vi.hoisted(() => vi.fn())

vi.mock("@/utils/message", () => ({
  sendMessage: sendMessageMock,
}))

const savedItems: SavedItem[] = [
  {
    id: "item-1",
    type: "selection",
    sourceText: "A frog reads every morning.",
    translatedText: null,
    explanation: null,
    note: null,
    url: "https://example.com/frog",
    title: "Frog article",
    contextText: "A frog reads every morning.",
    videoTimeMs: null,
    tags: [],
    screenshotDataUrl: "data:image/png;base64,ZmFrZQ==",
    screenshotCapturedAt: new Date("2026-05-18T08:00:01.000Z"),
    createdAt: new Date("2026-05-18T08:00:00.000Z"),
    updatedAt: new Date("2026-05-18T08:00:00.000Z"),
  },
  {
    id: "item-2",
    type: "selection",
    sourceText: "A turtle writes at night.",
    translatedText: null,
    explanation: null,
    note: null,
    url: "https://example.com/turtle",
    title: "Turtle article",
    contextText: "A turtle writes at night.",
    videoTimeMs: null,
    tags: [],
    screenshotDataUrl: null,
    screenshotCapturedAt: null,
    createdAt: new Date("2026-05-18T09:00:00.000Z"),
    updatedAt: new Date("2026-05-18T09:00:00.000Z"),
  },
]

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <SavedItemsPage />
      </SidebarProvider>
    </QueryClientProvider>,
  )
}

describe("saved items page", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    })
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it("lists saved items and filters them by search text", async () => {
    sendMessageMock.mockImplementation(async (type: string, query?: { search?: string }) => {
      if (type !== "listSavedItems") {
        throw new Error(`Unexpected message: ${type}`)
      }

      const search = query?.search?.toLowerCase()
      return search
        ? savedItems.filter(item => item.sourceText.toLowerCase().includes(search))
        : savedItems
    })

    renderPage()

    expect(await screen.findByText("A frog reads every morning.")).toBeInTheDocument()
    expect(screen.getByAltText("已保存的页面截图")).toHaveAttribute("src", "data:image/png;base64,ZmFrZQ==")
    expect(screen.getByText("A turtle writes at night.")).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText("搜索已保存文本..."), {
      target: { value: "frog" },
    })

    await waitFor(() => {
      expect(screen.getByText("A frog reads every morning.")).toBeInTheDocument()
      expect(screen.queryByText("A turtle writes at night.")).not.toBeInTheDocument()
    })
  })
})
