'use client'

import { ModalPortal } from '@/components/common'
import { Class } from '@/types'
import { PlusIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { createClient } from '@packages/supabase/utils/client'
import { Button } from '@packages/ui/components/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@packages/ui/components/table'

import { ClassAddForm } from './classAddForm'

export function ClassList({ id, isSub }: { id: string; isSub: boolean }) {
  const [classes, setClasses] = useState<Class[]>([])
  useEffect(() => {
    const fetchClasses = async () => {
      const supabase = await createClient()
      const { data, error } = await supabase
        .from('classes')
        .select('*')
        .or(`subject_id.eq.${id},category_id.eq.${id}`)
        .order('order_num', { ascending: true })

      if (error) {
        console.error('Error fetching classes:', error)
      }
      setClasses(data || [])
    }
    fetchClasses()
  }, [id])
  const [isOpen, setIsOpen] = useState(false)
  const handleAddClass = () => {
    setIsOpen(true)
  }
  const handleClose = () => {
    setIsOpen(false)
  }
  return (
    <div>
      <ModalPortal isOpen={isOpen} handleClose={handleClose}>
        <div>Class 추가</div>
        <ClassAddForm id={id} handleClose={handleClose} isSub={isSub} />
      </ModalPortal>
      <Button
        onClick={handleAddClass}
        variant='outline'
        className='float-right flex items-center gap-2'
      >
        <PlusIcon />
        추가
      </Button>
      <Table className='whitespace-nowrap mt-4'>
        <TableHeader className='bg-gray-100'>
          <TableRow>
            {/* <TableHead>id</TableHead> */}
            <TableHead>제목</TableHead>
            <TableHead className='max-w-60 overflow-hidden text-ellipsis'>
              url
            </TableHead>
            <TableHead>order_num</TableHead>
            <TableHead>학습지</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {classes.map((v) => (
            <TableRow key={v.id}>
              {/* <TableCell>{v.id}</TableCell> */}
              <TableCell>{v.title}</TableCell>
              <TableCell className='max-w-60 overflow-hidden text-ellipsis'>
                {v.url}
              </TableCell>
              <TableCell>{v.order_num}</TableCell>
              <TableCell>{v.handout}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
