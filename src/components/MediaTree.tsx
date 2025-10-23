import { useEffect, useState } from 'react'
import mediaData from '@/data/media-tree.json'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'

type TreeNode = {
  id: string;
  name: string;
  children?: TreeNode[];
}

export function MediaTree() {
  const [treeData, setTreeData] = useState<TreeNode[]>([])
  useEffect(() => {
    setTreeData(mediaData)
  }, [])

  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const [selectedPath, setSelectedPath] = useState<string>('')
  const [visibleLeafCount, setVisibleLeafCount] = useState<number>(0)

  useEffect(() => {
    const path = findPath(treeData, selectedId)
    setSelectedPath(path.join(' / '))
  }, [selectedId, treeData])

  useEffect(() => {
    const count = countVisibleLeaves(treeData, expandedIds)
    setVisibleLeafCount(count)
  }, [expandedIds, treeData, selectedId])

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const onSelect = (id: string) => setSelectedId(id)

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Media Levers Tree</CardTitle>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div><span className="font-medium">Path:</span> {selectedPath || '—'}</div>
          <div><span className="font-medium">Visible leaves:</span> {visibleLeafCount}</div>
          <div><span className="font-medium">Selected ID:</span> {selectedId ?? '—'}</div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[420px] pr-3">
          <div className="py-2">
            {treeData.map(node => (
              <TreeNodeItem
                key={node.id}
                node={node}
                expandedIds={expandedIds}
                selectedId={selectedId}
                onToggle={toggleExpand}
                onSelect={onSelect}
              />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

function TreeNodeItem({
  node,
  expandedIds,
  selectedId,
  onToggle,
  onSelect,
}: {
  node: TreeNode
  expandedIds: Set<string>
  selectedId: string | null
  onToggle: (id: string) => void
  onSelect: (id: string) => void
}) {
  const isExpanded = expandedIds.has(node.id)
  const isSelected = selectedId === node.id
  const hasChildren = Array.isArray(node.children) && node.children.length > 0

  return (
    <div className="ml-3">
      <div className={`flex items-center gap-2 rounded px-1 py-1 ${isSelected ? 'bg-accent' : ''}`}>
        {hasChildren ? (
          <button className="w-5 text-muted-foreground" onClick={() => onToggle(node.id)} aria-label="Toggle" aria-expanded={isExpanded}>
            {isExpanded ? '▾' : '▸'}
          </button>
        ) : (
          <span className="w-5" />
        )}
        <button
          className={`text-left ${isSelected ? 'font-semibold' : 'text-foreground'}`}
          onClick={() => onSelect(node.id)}
          aria-current={isSelected ? 'true' : undefined}
        >
          {node.name}
        </button>
      </div>
      {hasChildren && isExpanded && (
        <div className="ml-4 border-l pl-3">
          {node.children!.map((child, index) => (
            <TreeNodeItem
              key={index}
              node={child}
              expandedIds={expandedIds}
              selectedId={selectedId}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}
// TODO: implement this function
/**
 * Return the path of node names from any root to the node with the given id.
 *
 * Example:
 *   // Display path for the SEO variable
 *   // Result names: ["Marketing", "SEO", "Traffic SEO"]
 *   const names = findPath(nodes, 'V_TRAFFIC_SEO')
 *
 * Assumptions:
 * - `id` is unique in the forest.
 * - Multiple roots are allowed.
 * - Returns [] when `selectedId` is null or not found.
 */
function findPath(nodes: TreeNode[], selectedId: string | null): string[] {
  // Use params to satisfy TS noUnusedParameters without changing behavior
  void nodes
  void selectedId
  return ["findPath not Implemented"]
}

function countVisibleLeaves(nodes: TreeNode[], expandedIds: Set<string>): number {
  let count = 0
  const walk = (node: TreeNode) => {
    if (!node.children || node.children.length === 0) {
      count += 1
      return
    }
    if (expandedIds.has(node.id)) {
      node.children.forEach(walk)
    }
  }
  nodes.forEach(walk)
  return count
}


