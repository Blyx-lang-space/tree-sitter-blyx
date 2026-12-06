vim.filetype.add({ extension = { blyx = "blyx" } })
vim.api.nvim_create_autocmd("FileType", {
  pattern = "blyx",
  callback = function(args)
    vim.treesitter.start(args.buf, "blyx")
  end,
})
