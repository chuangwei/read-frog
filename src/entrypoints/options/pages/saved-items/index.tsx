import type { SavedItem, SavedItemListQuery } from "@/types/saved-item"
import { Icon } from "@iconify/react"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/base-ui/badge"
import { Button } from "@/components/ui/base-ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/base-ui/empty"
import { Input } from "@/components/ui/base-ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemTitle } from "@/components/ui/base-ui/item"
import { Spinner } from "@/components/ui/base-ui/spinner"
import { getChineseText } from "@/utils/chinese-text"
import { sendMessage } from "@/utils/message"
import { queryClient } from "@/utils/tanstack-query"
import { PageLayout } from "../../components/page-layout"

const SAVED_ITEMS_QUERY_KEY = ["saved-items"] as const

function formatSavedItemDate(date: Date) {
  return new Date(date).toLocaleString()
}

function getSavedItemSource(item: SavedItem) {
  return item.title || item.url || "未知来源"
}

async function listSavedItems(query: SavedItemListQuery) {
  return sendMessage("listSavedItems", query)
}

async function deleteSavedItem(id: string) {
  await sendMessage("deleteSavedItem", { id })
}

export function SavedItemsPage() {
  const [search, setSearch] = useState("")
  const searchQuery = search.trim() || undefined
  const { data: savedItems, isPending } = useQuery({
    queryKey: [...SAVED_ITEMS_QUERY_KEY, searchQuery ?? ""],
    queryFn: () => listSavedItems({
      limit: 200,
      search: searchQuery,
    }),
  })

  return (
    <PageLayout
      title="已保存内容"
      innerClassName="flex flex-col gap-5 p-8"
    >
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">
          阅读和管理你从划词工具栏保存的文本。
        </p>
      </div>

      <Input
        value={search}
        onChange={event => setSearch(event.target.value)}
        placeholder="搜索已保存文本..."
        className="max-w-md"
      />

      {isPending && (
        <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
          <Spinner />
          正在加载已保存内容...
        </div>
      )}

      {!isPending && savedItems?.length === 0 && (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon icon="tabler:bookmark-off" />
            </EmptyMedia>
            <EmptyTitle>还没有保存内容</EmptyTitle>
            <EmptyDescription>
              {search.trim()
                ? "没有匹配此搜索的保存内容。"
                : "在网页上选择文本并点击保存，即可在这里查看。"}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {!isPending && savedItems && savedItems.length > 0 && (
        <ItemGroup className="gap-3">
          {savedItems.map(item => (
            <SavedItemCard key={item.id} item={item} />
          ))}
        </ItemGroup>
      )}
    </PageLayout>
  )
}

function SavedItemCard({ item }: { item: SavedItem }) {
  const { mutate: removeItem, isPending: isDeleting } = useMutation({
    mutationFn: deleteSavedItem,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: SAVED_ITEMS_QUERY_KEY })
      toast.success("已删除保存内容")
    },
  })

  return (
    <Item variant="muted" className="items-start">
      {item.screenshotDataUrl && (
        <img
          src={item.screenshotDataUrl}
          alt="已保存的页面截图"
          className="h-24 w-36 shrink-0 rounded-md border object-cover"
          loading="lazy"
        />
      )}
      <ItemContent className="min-w-0">
        <ItemTitle className="max-w-full">
          <span className="truncate">{getSavedItemSource(item)}</span>
          <Badge variant="outline" size="sm">{getChineseText(`options.savedItems.types.${item.type}`)}</Badge>
        </ItemTitle>
        <ItemDescription className="line-clamp-4 whitespace-pre-wrap text-foreground">
          {item.sourceText}
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="删除已保存内容"
          disabled={isDeleting}
          onClick={() => removeItem(item.id)}
        >
          {isDeleting ? <Spinner /> : <Icon icon="tabler:trash" />}
        </Button>
      </ItemActions>
      <ItemFooter className="text-xs text-muted-foreground">
        <span>{formatSavedItemDate(item.createdAt)}</span>
        {item.url && (
          <a href={item.url} target="_blank" rel="noreferrer" className="truncate hover:underline">
            {item.url}
          </a>
        )}
      </ItemFooter>
    </Item>
  )
}
