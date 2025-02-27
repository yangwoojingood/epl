'use client'

import { ModalPortal } from '@/components/common'
import { Class } from '@/types'
import { PlusIcon } from 'lucide-react'
import { EllipsisIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useClass } from '@hooks'

import { createClient } from '@packages/supabase/utils/client'
import { Button } from '@packages/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@packages/ui/components/dropdown-menu'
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
  const { handleDeleteClass } = useClass()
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
  const handleDelete = (id: string) => {
    const a = confirm('정말 수업을 삭제하시겠습니까?')
    if (a) {
      handleDeleteClass(id)
    }
  }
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
            <TableHead></TableHead>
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
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <EllipsisIcon className='h-4' />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className='rounded-lg'>
                    <DropdownMenuItem className='flex justify-center w-full h-full cursor-pointer'>
                      <p
                        className='text-red-500'
                        onClick={() => {
                          handleDelete(v.id)
                        }}
                      >
                        삭제
                      </p>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
